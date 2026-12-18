import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { DictionaryExtractor } from '../src/llm/dictionary.extractor.js';
import { LlmFitAnalyzer, RulesFitAnalyzer, type FitAnalyzer } from '../src/llm/fit-analyzer.js';
import type { LlmClient } from '../src/llm/llm-client.js';
import {
  LlmRequirementExtractor,
  type RequirementExtractor,
} from '../src/llm/requirement-extractor.js';
import { RetryLlmClient } from '../src/llm/retry-llm-client.js';
import { slugify } from '../src/skills/slugify.js';

const here = dirname(fileURLToPath(import.meta.url));
const DEFAULT_PAUSE_MS = 4500; // Gemini free tier allows 15 requests/minute

interface ExtractionCase {
  id: string;
  title: string;
  description: string;
  /** Requirements a good extractor must return. */
  expected: string[];
  /** Plausible extras (nice-to-have, responsibilities): neither rewarded nor penalised. */
  acceptable?: string[];
}

interface Skill {
  id: string;
  name: string;
  years: number | null;
  level: string | null;
  confirmed: boolean;
}

interface Fact {
  id: string;
  kind: string;
  title: string;
  details: string | null;
  confirmed: boolean;
}

interface FitCase {
  id: string;
  name: string;
  vacancy: { title: string; company: string };
  requirements: string[];
  skills: Skill[];
  facts: Fact[];
  expected: { requirement: string; covered: boolean; evidence: string[] }[];
}

type Provider = 'dictionary' | 'gemini' | 'anthropic';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const round = (n: number) => Math.round(n * 1000) / 1000;
const mean = (values: number[]) =>
  values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
const readCases = <T>(file: string) =>
  JSON.parse(readFileSync(join(here, 'cases', file), 'utf8')) as T[];

function fail(message: string): never {
  console.error(message);
  process.exit(2);
}

async function createClient(provider: 'gemini' | 'anthropic'): Promise<LlmClient> {
  // read straight from the environment: no database-backed quota involved
  if (provider === 'gemini') {
    const key = process.env.GEMINI_API_KEY;
    if (!key) fail('GEMINI_API_KEY is not set in the environment; refusing to run.');
    const { GeminiClient } = await import('../src/llm/gemini.client.js');
    return new RetryLlmClient(
      new GeminiClient(key, process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'),
    );
  }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) fail('ANTHROPIC_API_KEY is not set in the environment; refusing to run.');
  const { AnthropicClient } = await import('../src/llm/anthropic.client.js');
  return new RetryLlmClient(
    new AnthropicClient(key, process.env.ANTHROPIC_MODEL || 'claude-opus-5-5'),
  );
}

// ---------- extraction ----------

interface ExtractionResult {
  id: string;
  title: string;
  error?: string;
  predicted?: string[];
  precision?: number;
  recall?: number;
  f1?: number;
  missed?: string[];
  falsePositives?: string[];
}

function scoreExtraction(c: ExtractionCase, predicted: string[]): ExtractionResult {
  const expected = new Set(c.expected.map(slugify));
  const acceptable = new Set((c.acceptable ?? []).map(slugify));
  const got = new Map(predicted.map((p) => [slugify(p), p] as const));
  const hits = [...got.keys()].filter((s) => expected.has(s));
  const falsePositives = [...got].filter(([s]) => !expected.has(s) && !acceptable.has(s));
  const precisionDenominator = hits.length + falsePositives.length;
  const precision = precisionDenominator ? hits.length / precisionDenominator : 0;
  const recall = expected.size ? hits.length / expected.size : 1;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  return {
    id: c.id,
    title: c.title,
    predicted,
    precision: round(precision),
    recall: round(recall),
    f1: round(f1),
    missed: c.expected.filter((e) => !got.has(slugify(e))),
    falsePositives: falsePositives.map(([, name]) => name),
  };
}

async function runExtraction(
  cases: ExtractionCase[],
  extractor: RequirementExtractor,
  pauseMs: number,
) {
  const results: ExtractionResult[] = [];
  for (const [i, c] of cases.entries()) {
    if (pauseMs && i > 0) await sleep(pauseMs);
    try {
      results.push(scoreExtraction(c, await extractor.extract(c)));
    } catch (error) {
      results.push({ id: c.id, title: c.title, error: errorMessage(error) });
    }
  }
  const scored = results.filter((r) => !r.error);
  return {
    cases: results,
    summary: {
      cases: results.length,
      errors: results.length - scored.length,
      precision: round(mean(scored.map((r) => r.precision!))),
      recall: round(mean(scored.map((r) => r.recall!))),
      f1: round(mean(scored.map((r) => r.f1!))),
    },
  };
}

// ---------- fit ----------

interface FitRequirementResult {
  requirement: string;
  expectedCovered: boolean;
  covered: boolean;
  correct: boolean;
  evidenceId: string | null;
  /** Covered as expected, and the cited entry is one of the allowed ones. */
  evidenceAllowed: boolean | null;
  violations: string[];
}

interface FitCaseResult {
  id: string;
  name: string;
  error?: string;
  accuracy?: number;
  violations?: number;
  requirements?: FitRequirementResult[];
}

async function scoreFit(c: FitCase, analyzer: FitAnalyzer): Promise<FitCaseResult> {
  // same as the app: only confirmed entries reach the analyzer
  const skills = c.skills.filter((s) => s.confirmed);
  const facts = c.facts.filter((f) => f.confirmed);
  const result = await analyzer.analyze({
    vacancy: c.vacancy,
    requirements: c.requirements,
    skills,
    facts,
  });

  const entries = new Map<string, { confirmed: boolean; type: 'skill' | 'fact' }>([
    ...c.skills.map((s) => [s.id, { confirmed: s.confirmed, type: 'skill' as const }] as const),
    ...c.facts.map((f) => [f.id, { confirmed: f.confirmed, type: 'fact' as const }] as const),
  ]);

  const rows = c.expected.map((exp): FitRequirementResult => {
    const got = result.requirements.find(
      (r) => slugify(r.requirement) === slugify(exp.requirement),
    );
    const covered = got?.covered ?? false;
    const evidence = got?.evidence ?? null;
    const violations: string[] = [];
    if (covered && !evidence) violations.push('covered without evidence');
    if (evidence) {
      const entry = entries.get(evidence.id);
      if (!entry) violations.push(`evidence cites non-existent id ${evidence.id}`);
      else if (!entry.confirmed) violations.push(`evidence cites unconfirmed id ${evidence.id}`);
      else if (entry.type !== evidence.type)
        violations.push(`evidence type mismatch for ${evidence.id}`);
    }
    return {
      requirement: exp.requirement,
      expectedCovered: exp.covered,
      covered,
      correct: covered === exp.covered,
      evidenceId: evidence?.id ?? null,
      evidenceAllowed: covered && exp.covered ? exp.evidence.includes(evidence?.id ?? '') : null,
      violations,
    };
  });
  return {
    id: c.id,
    name: c.name,
    accuracy: round(mean(rows.map((r) => (r.correct ? 1 : 0)))),
    violations: rows.reduce((n, r) => n + r.violations.length, 0),
    requirements: rows,
  };
}

async function runFit(cases: FitCase[], analyzer: FitAnalyzer, pauseMs: number) {
  const results: FitCaseResult[] = [];
  for (const [i, c] of cases.entries()) {
    if (pauseMs && i > 0) await sleep(pauseMs);
    try {
      results.push(await scoreFit(c, analyzer));
    } catch (error) {
      results.push({ id: c.id, name: c.name, error: errorMessage(error) });
    }
  }
  const rows = results.flatMap((r) => r.requirements ?? []);
  const evidenceRows = rows.filter((r) => r.evidenceAllowed !== null);
  return {
    cases: results,
    summary: {
      cases: results.length,
      errors: results.filter((r) => r.error).length,
      requirements: rows.length,
      coverageAccuracy: round(mean(rows.map((r) => (r.correct ? 1 : 0)))),
      missedCoverage: rows.filter((r) => r.expectedCovered && !r.covered).length,
      falseCoverage: rows.filter((r) => !r.expectedCovered && r.covered).length,
      evidenceAccuracy: round(mean(evidenceRows.map((r) => (r.evidenceAllowed ? 1 : 0)))),
      groundingViolations: rows.reduce((n, r) => n + r.violations.length, 0),
    },
  };
}

// ---------- output ----------

const errorMessage = (e: unknown) => (e instanceof Error ? e.message : String(e));
const pct = (n: number | undefined) => (n === undefined ? '-' : n.toFixed(2));

function printTable(headers: string[], rows: string[][]) {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
  const line = (cells: string[]) => cells.map((c, i) => c.padEnd(widths[i])).join('  ');
  console.log(line(headers));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const row of rows) console.log(line(row));
}

async function main() {
  const { values } = parseArgs({
    options: {
      provider: { type: 'string', default: 'dictionary' },
      only: { type: 'string' },
      limit: { type: 'string' },
      cases: { type: 'string' },
      pause: { type: 'string' },
    },
  });
  const provider = values.provider as Provider;
  if (!['dictionary', 'gemini', 'anthropic'].includes(provider)) {
    fail(`Unknown --provider "${provider}" (use dictionary, gemini or anthropic).`);
  }
  if (values.only && values.only !== 'extraction' && values.only !== 'fit') {
    fail(`Unknown --only "${values.only}" (use extraction or fit).`);
  }
  const limit = values.limit ? Number(values.limit) : undefined;
  if (limit !== undefined && (!Number.isInteger(limit) || limit < 1)) {
    fail('--limit must be a positive integer.');
  }

  const pause = values.pause ? Number(values.pause) : DEFAULT_PAUSE_MS;
  if (!Number.isFinite(pause) || pause < 0) fail('--pause must be a non-negative number of ms.');
  const wanted = values.cases
    ? new Set(
        values.cases
          .split(',')
          .map((id) => id.trim())
          .filter(Boolean),
      )
    : undefined;

  const runExtract = values.only !== 'fit';
  const runFitCases = values.only !== 'extraction';
  const pick = <T extends { id: string }>(all: T[]) =>
    (wanted ? all.filter((c) => wanted.has(c.id)) : all).slice(0, limit);
  const extractionCases = pick(readCases<ExtractionCase>('extraction.json'));
  const fitCases = pick(readCases<FitCase>('fit.json'));
  if (wanted) {
    const known = new Set([...extractionCases, ...fitCases].map((c) => c.id));
    const unknown = [...wanted].filter((id) => !known.has(id));
    if (unknown.length) fail(`Unknown or excluded case ids in --cases: ${unknown.join(', ')}`);
  }

  let extractor: RequirementExtractor = new DictionaryExtractor();
  let analyzer: FitAnalyzer = new RulesFitAnalyzer();
  const llm = provider !== 'dictionary';
  if (llm) {
    const calls = (runExtract ? extractionCases.length : 0) + (runFitCases ? fitCases.length : 0);
    const client = await createClient(provider);
    console.warn(
      `WARNING: this run makes ${calls} real ${provider} API calls and spends quota/money ` +
        `(${pause} ms pause between calls).`,
    );
    extractor = new LlmRequirementExtractor(client);
    analyzer = new LlmFitAnalyzer(client);
  }

  const report: Record<string, unknown> = { provider, startedAt: new Date().toISOString() };
  let violations = 0;
  let calls = 0;
  const failedIds: string[] = [];

  if (runExtract) {
    const extraction = await runExtraction(extractionCases, extractor, llm ? pause : 0);
    report.extraction = extraction;
    calls += extraction.cases.length;
    failedIds.push(...extraction.cases.filter((r) => r.error).map((r) => r.id));
    console.log(`\nExtraction (${provider})`);
    printTable(
      ['case', 'precision', 'recall', 'f1', 'missed / false positives'],
      extraction.cases.map((r) => [
        r.id,
        pct(r.precision),
        pct(r.recall),
        pct(r.f1),
        r.error
          ? `ERROR: ${r.error}`
          : `-${r.missed!.length} / +${r.falsePositives!.length}` +
            (r.missed!.length ? `  missed: ${r.missed!.join(', ')}` : ''),
      ]),
    );
    const s = extraction.summary;
    console.log(
      `mean: precision ${pct(s.precision)}  recall ${pct(s.recall)}  f1 ${pct(s.f1)}` +
        `  (${s.cases} cases, ${s.errors} errors)`,
    );
  }

  if (runFitCases) {
    if (llm && calls > 0 && fitCases.length) await sleep(pause);
    const fit = await runFit(fitCases, analyzer, llm ? pause : 0);
    report.fit = fit;
    calls += fit.cases.length;
    failedIds.push(...fit.cases.filter((r) => r.error).map((r) => r.id));
    violations = fit.summary.groundingViolations;
    console.log(`\nFit (${provider})`);
    printTable(
      ['case', 'accuracy', 'violations', 'name'],
      fit.cases.map((r) => [
        r.id,
        pct(r.accuracy),
        String(r.violations ?? '-'),
        r.error ? `ERROR: ${r.error}` : r.name,
      ]),
    );
    const s = fit.summary;
    console.log(
      `coverage accuracy ${pct(s.coverageAccuracy)} over ${s.requirements} requirements ` +
        `(missed coverage ${s.missedCoverage}, false coverage ${s.falseCoverage}), ` +
        `evidence accuracy ${pct(s.evidenceAccuracy)}, ${s.errors} errors`,
    );
    console.log(`GROUNDING VIOLATIONS: ${s.groundingViolations}`);
    for (const c of fit.cases) {
      for (const r of c.requirements ?? []) {
        for (const v of r.violations) console.log(`  ${c.id} "${r.requirement}": ${v}`);
      }
    }
  }

  console.log(`\nerrors: ${failedIds.length} of ${calls} calls`);
  if (failedIds.length) {
    console.log(
      `rerun failed with: pnpm --filter @gapwise/api eval --provider ${provider} ` +
        `--cases ${failedIds.join(',')}`,
    );
  }

  const dir = join(here, 'results');
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}-${provider}.json`);
  writeFileSync(file, JSON.stringify(report, null, 2) + '\n');
  console.log(`\nResults written to ${file}`);

  if (violations > 0) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
