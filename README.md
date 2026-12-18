# Gapwise

A job-application tracker with an AI fit analysis that only trusts what you have confirmed about yourself.

Paste a vacancy, extract its requirements, and Gapwise compares them with your **confirmed** skills
and facts: what you cover, what you do not, and what is worth emphasising. It can then draft a cover
letter in which every claim points back to a confirmed skill or fact, so nothing is invented.

**Live demo: https://gapwise-pi.vercel.app/** (synthetic data, see [About the live demo](#about-the-live-demo))

![Vacancy list](docs/screenshots/01-vacancies.png)

## How it works

- **Profile.** Skills (with years and level) and facts (experience, education, languages). Only
  entries you mark as confirmed ever reach a model.
- **Vacancies.** Pasted text, with a URL kept as metadata only. Requirements are extracted by an LLM
  or a plain dictionary, and you edit the list by hand.
- **Fit analysis.** Each requirement is marked covered or not, with the evidence cited. A model that
  fails or runs out of quota degrades to a rule-based analyzer instead of failing the request.
- **Cover letter.** Claims without a valid reference to a confirmed skill or fact are dropped. A
  "Sources" toggle shows which skill or fact backs each paragraph.
- **Applications.** A status per application (applied, interview, offer, rejected, withdrawn), with a
  history per vacancy.

|                                                                            |                                                             |
| -------------------------------------------------------------------------- | ----------------------------------------------------------- |
| ![Requirements and fit analysis](docs/screenshots/02-requirements-fit.png) | ![Application stepper](docs/screenshots/03-application.png) |
| ![Cover letter with sources](docs/screenshots/04-cover-letter.png)         | ![Profile](docs/screenshots/05-profile.png)                 |

## Stack

| Part             | Tech                                                                     |
| ---------------- | ------------------------------------------------------------------------ |
| Monorepo         | pnpm workspaces and Turborepo                                            |
| Web (`apps/web`) | Next.js 16 (App Router, cache components), React, Tailwind CSS 4         |
| API (`apps/api`) | NestJS 12, TypeORM, PostgreSQL, Swagger at `/docs`                       |
| Shared           | `packages/shared`: types and constants used by both sides                |
| LLM              | Gemini or Anthropic behind one `LlmClient` interface, or no model at all |
| Database         | PostgreSQL 17 with pgvector (Docker locally, Neon in production)         |

Hosting: web on Vercel, API on Render, database on Neon, all in Frankfurt.

### About the live demo

The demo runs on free tiers, so a few things behave differently from a paid setup:

- **Cold start.** The API on Render's free plan goes to sleep after about 15 minutes without
  traffic, and the first request after that can take tens of seconds. An
  [UptimeRobot](https://uptimerobot.com) HTTP monitor checks the public `/health` endpoint every
  5 minutes to keep the API awake. If the demo has still been idle for a while, give the first page a
  moment to load.
- **Database wake-up.** Neon also suspends an idle database. The first query after a pause can take an
  extra second or two. `/health` deliberately does not touch the database, so the pings do not keep
  it awake.
- **AI limits.** Model calls are capped per day and per minute for the whole demo. When the cap is
  reached, extraction and analysis fall back to the dictionary and rules, and drafting a cover letter
  shows a "limit used up" message until it resets (UTC midnight).
- **Shared, synthetic data.** Everyone sees the same fictional profile and vacancies, and changes may
  be reset at any time.

## Design choices

- **Grounded in confirmed facts.** Unconfirmed entries are filtered out before a prompt is built. The
  model returns references (`S1`, `F2`) to the entries it used, and answers that cite nothing valid
  are discarded.
- **Works without a model.** With `LLM_PROVIDER=dictionary` (the default) requirement extraction and
  analysis run on a dictionary and rules, so the app is usable without any API key.
- **Data stays on the server.** The browser only talks to Next.js. The web server calls the API with a
  shared secret (`x-api-key`) that never reaches the client.
- **Cost control for a public demo.** Every provider call is counted in the database against a daily
  and a per-minute limit. The demo runs on synthetic data.
- **Long AI calls run as background jobs.** A button queues a job in a Postgres table and the page
  polls it, so a slow or cold-starting API never leaves the browser hanging. No Redis: the runner
  lives in the API process and claims jobs with `FOR UPDATE SKIP LOCKED`.
- **Transient model errors are retried.** A 503 or 429 from the provider is retried twice with a
  short pause before the app falls back to the rules.
- **Quality is measured, not guessed.** An evaluation harness (`apps/api/evals`) scores requirement
  extraction and fit analysis on hand-labelled cases and checks that no answer cites an unconfirmed
  entry. See [its README](apps/api/evals/README.md).
- **Cached reads, targeted invalidation.** API reads go through Next's data cache under the tags
  `vacancies`, `profile` and `vacancy:<id>`. Server actions expire only the tags of what they changed.

## Run it locally

Requirements: Node 24, pnpm 12.29 (`corepack enable`), Docker.

```bash
pnpm install
pnpm --filter @gapwise/shared build

# database
docker compose -f infra/docker-compose.yml up -d

# environment
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

# schema, and optionally the synthetic demo data
pnpm --filter @gapwise/api migration:run
pnpm --filter @gapwise/api seed

# API on :3000 and web on :3001
pnpm turbo dev
```

Open http://localhost:3001. The API docs are at http://localhost:3000/docs.

To use a model, set `LLM_PROVIDER` to `gemini` or `anthropic` and add the matching key in
`apps/api/.env`. See `apps/api/.env.example` for every variable, including the call limits
(`LLM_DAILY_LIMIT`, `LLM_MINUTE_LIMIT`) and the shared secret (`API_KEY`, leave it empty locally).

## Useful commands

| Command                                                | What it does                                             |
| ------------------------------------------------------ | -------------------------------------------------------- |
| `pnpm format` / `pnpm format:check`                    | Prettier                                                 |
| `pnpm turbo build` / `pnpm turbo lint`                 | Build and lint every package (what CI runs)              |
| `pnpm --filter @gapwise/api eval [--provider gemini]`  | Score extraction and fit analysis (LLM modes cost quota) |
| `pnpm --filter @gapwise/api migration:generate <path>` | Generate a migration from entity changes                 |
| `pnpm --filter @gapwise/api seed --reset`              | Recreate the demo rows (also deletes matching rows)      |
| `pnpm --filter @gapwise/api migration:run:remote`      | Run migrations on the database in `.env.remote`          |

## Status and roadmap

Done: profile, vacancies, requirements, fit analysis, cover letters, applications, demo data, call
limits, deployment, background jobs for AI calls, evaluation harness.

Not yet: automated tests, user accounts.
