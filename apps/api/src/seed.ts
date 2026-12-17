import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { ApplicationStatus, ProfileFactKind, SkillLevel } from '@gapwise/shared';
import type { EntityManager } from 'typeorm';
import dataSource from './data-source.js';
import { JobApplication } from './applications/job-application.entity.js';
import { ProfileFact } from './profile-facts/profile-fact.entity.js';
import { Skill } from './skills/skill.entity.js';
import { slugify } from './skills/slugify.js';
import { Vacancy } from './vacancies/vacancy.entity.js';

interface DemoFile {
  skills: { name: string; years: number | null; level: SkillLevel | null; confirmed: boolean }[];
  facts: { kind: ProfileFactKind; title: string; details: string | null; confirmed: boolean }[];
  vacancies: {
    title: string;
    company: string;
    description: string;
    application?: { status: ApplicationStatus; daysAgo: number; notes: string | null };
  }[];
}

interface Counter {
  created: number;
  skipped: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const RESET = process.argv.includes('--reset');
const WIPE = process.argv.includes('--wipe');

async function loadDemo(): Promise<DemoFile> {
  const path = fileURLToPath(new URL('../seed/demo.json', import.meta.url));
  return JSON.parse(await readFile(path, 'utf8')) as DemoFile;
}

/** Prints only the host (and port) from DATABASE_URL, never the credentials. */
function databaseHost(): string {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  try {
    return new URL(url).host;
  } catch {
    throw new Error('DATABASE_URL is not a valid URL');
  }
}

async function resetDemoRows(m: EntityManager, demo: DemoFile): Promise<void> {
  // Applications are removed by the ON DELETE CASCADE on job_applications.vacancyId.
  for (const v of demo.vacancies) {
    await m.delete(Vacancy, { title: v.title, company: v.company });
  }
  for (const s of demo.skills) {
    await m.delete(Skill, { slug: slugify(s.name) });
  }
  for (const f of demo.facts) {
    await m.delete(ProfileFact, { title: f.title });
  }
}

/**
 * Empties vacancies, skills and facts, whoever added them, so a public demo starts clean.
 * Requirements, analyses, letters and applications go with their vacancy (ON DELETE CASCADE).
 * llm_calls stays: resetting the demo must not reset the AI quota.
 */
async function wipeAll(m: EntityManager): Promise<void> {
  for (const entity of [Vacancy, Skill, ProfileFact]) {
    await m.createQueryBuilder().delete().from(entity).execute();
  }
}

async function seed(m: EntityManager, demo: DemoFile) {
  const skills: Counter = { created: 0, skipped: 0 };
  const facts: Counter = { created: 0, skipped: 0 };
  const vacancies: Counter = { created: 0, skipped: 0 };
  const applications: Counter = { created: 0, skipped: 0 };

  if (WIPE) await wipeAll(m);
  else if (RESET) await resetDemoRows(m, demo);

  for (const s of demo.skills) {
    const slug = slugify(s.name);
    if (await m.existsBy(Skill, { slug })) {
      skills.skipped++;
      continue;
    }
    await m.insert(Skill, {
      name: s.name,
      slug,
      years: s.years,
      level: s.level,
      confirmed: s.confirmed,
    });
    skills.created++;
  }

  for (const f of demo.facts) {
    if (await m.existsBy(ProfileFact, { title: f.title })) {
      facts.skipped++;
      continue;
    }
    await m.insert(ProfileFact, {
      kind: f.kind,
      title: f.title,
      details: f.details,
      confirmed: f.confirmed,
    });
    facts.created++;
  }

  for (const v of demo.vacancies) {
    if (await m.existsBy(Vacancy, { title: v.title, company: v.company })) {
      vacancies.skipped++;
      if (v.application) applications.skipped++;
      continue;
    }
    const vacancy = m.create(Vacancy, {
      title: v.title,
      company: v.company,
      description: v.description,
      url: null,
    });
    await m.save(vacancy);
    vacancies.created++;

    if (v.application) {
      await m.insert(JobApplication, {
        vacancyId: vacancy.id,
        status: v.application.status,
        appliedAt: new Date(Date.now() - v.application.daysAgo * DAY_MS),
        notes: v.application.notes,
      });
      applications.created++;
    }
  }

  return { skills, facts, vacancies, applications };
}

async function main(): Promise<void> {
  const demo = await loadDemo();
  console.log(`Database host: ${databaseHost()}`);
  // --wipe deletes real data too: never by accident on a local database
  if (WIPE && process.env.ALLOW_WIPE !== '1') {
    throw new Error('--wipe deletes all vacancies, skills and facts: set ALLOW_WIPE=1 to confirm');
  }
  const mode = WIPE
    ? 'wipe everything, then seed'
    : RESET
      ? 'reset the demo rows, then seed'
      : 'seed (existing rows are skipped)';
  console.log(`Mode: ${mode}`);

  await dataSource.initialize();
  try {
    const stats = await dataSource.transaction((m) => seed(m, demo));
    for (const [name, c] of Object.entries(stats)) {
      console.log(`${name}: created ${c.created}, skipped ${c.skipped}`);
    }
  } finally {
    if (dataSource.isInitialized) await dataSource.destroy();
  }
}

main().catch((err: unknown) => {
  console.error('Seed failed:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
