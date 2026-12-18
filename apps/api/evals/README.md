# Evals

Quality checks for the two AI-backed features: requirement extraction and fit analysis. They are
not unit tests: they print metrics you compare between providers and before/after a prompt change.
The analyzers/extractors are called directly, so no database and no NestJS app are needed.

## What is measured

- Extraction (`cases/extraction.json`): precision, recall and F1 per case and as a mean. Names are
  compared after `slugify`. `expected` is the hand-labelled list from the vacancy's Requirements
  section; `acceptable` holds plausible extras (nice-to-have, responsibilities) that are neither
  rewarded nor counted as false positives.
- Fit (`cases/fit.json`): per-requirement coverage accuracy (covered or not), evidence accuracy
  (cited entry is in the allowed list) and GROUNDING violations, which must be 0: evidence citing
  an unconfirmed or non-existent id, and covered requirements without evidence. Like the app, only
  confirmed entries are handed to the analyzer; unconfirmed ones exist in the cases to catch
  anything that still leaks them. Exit code is 1 when a violation is found.

## Run

```bash
pnpm --filter @gapwise/api eval                          # dictionary + rules, no key, free
pnpm --filter @gapwise/api eval --provider gemini     # needs GEMINI_API_KEY (GEMINI_MODEL optional)
pnpm --filter @gapwise/api eval --provider anthropic  # needs ANTHROPIC_API_KEY (ANTHROPIC_MODEL optional)
pnpm --filter @gapwise/api eval --only fit --limit 3
pnpm --filter @gapwise/api eval --provider gemini --cases ex-04,fit-01   # only these case ids
pnpm --filter @gapwise/api eval --provider gemini --pause 6000           # ms between LLM calls
```

`--cases` takes a comma-separated list of case ids and combines with `--only` and `--limit`.
LLM clients are wrapped in the same `RetryLlmClient` as the app (503/429/5xx/network errors are
retried twice), so the numbers reflect what users see. The run ends with `errors: N of M calls`;
when N > 0 it also prints a ready-to-paste `--cases` command to rerun only the failed cases.

Keys are read from the environment or `apps/api/.env` (not from the database quota). The run refuses to start
without the key. Results are also written to `results/<timestamp>-<provider>.json` (git-ignored).

LLM modes spend real quota: one call per case (the number is printed before the run), with a
4500 ms pause between calls by default (Gemini free tier: 15 requests/minute; see `--pause`).

## Add a case

- Extraction: append `{ id, title, description, expected, acceptable }` to `cases/extraction.json`.
- Fit: append `{ id, name, vacancy, requirements, skills, facts, expected }`; every skill/fact has an
  `id` and `confirmed`; each `expected` entry has `requirement`, `covered` and the `evidence` ids
  that may serve as proof (empty when not covered). Include unconfirmed entries that must not count.

Type-check: `npx tsc --noEmit -p apps/api/evals/tsconfig.json`.
