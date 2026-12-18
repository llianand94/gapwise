import type { JobErrorCode, JobKind } from '@gapwise/shared';
import {
  HttpException,
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { AnalysesService } from '../analyses/analyses.service.js';
import { CoverLettersService } from '../cover-letters/cover-letters.service.js';
import { ExtractionService } from '../extraction/extraction.service.js';
import { LlmQuotaError } from '../llm/llm-quota.service.js';
import { Job } from './job.entity.js';

const POLL_MS = 1000;
const SWEEP_MS = 60 * 1000;
const STALE_RUNNING_MS = 5 * 60 * 1000;
const KEEP_MS = 2 * 24 * 60 * 60 * 1000;

interface Claimed {
  id: string;
  kind: JobKind;
  vacancyId: string;
}

/**
 * Takes queued jobs one at a time and runs them through the existing services. It lives in the API
 * process so a single free instance is enough; it only needs the database, so it can move to its
 * own entrypoint later. Several runners are safe: a job is claimed with FOR UPDATE SKIP LOCKED.
 */
@Injectable()
export class JobRunner implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(JobRunner.name);
  private timer: NodeJS.Timeout | null = null;
  private stopped = false;
  private current: Promise<void> = Promise.resolve();
  private lastSweep = 0;

  constructor(
    private readonly extraction: ExtractionService,
    private readonly analyses: AnalysesService,
    private readonly coverLetters: CoverLettersService,
    @InjectRepository(Job) private readonly jobs: Repository<Job>,
  ) {}

  async onApplicationBootstrap() {
    try {
      await this.sweep();
    } catch (error) {
      this.logger.warn(`Startup sweep failed: ${String(error)}`);
    }
    this.schedule();
  }

  async onModuleDestroy() {
    this.stopped = true;
    if (this.timer) clearTimeout(this.timer);
    await this.current;
  }

  private schedule() {
    if (this.stopped) return;
    this.timer = setTimeout(() => {
      this.current = this.tick().finally(() => this.schedule());
    }, POLL_MS);
  }

  private async tick() {
    try {
      if (Date.now() - this.lastSweep >= SWEEP_MS) await this.sweep();
      const job = await this.claim();
      if (job) await this.execute(job);
    } catch (error) {
      this.logger.error(`Job runner tick failed: ${String(error)}`);
    }
  }

  /** Atomically moves the oldest queued job to running; null when there is none. */
  private async claim(): Promise<Claimed | null> {
    const raw: unknown = await this.jobs.query(
      `UPDATE "jobs" SET "status" = 'running', "startedAt" = now()
       WHERE "id" = (
         SELECT "id" FROM "jobs" WHERE "status" = 'queued'
         ORDER BY "createdAt" LIMIT 1 FOR UPDATE SKIP LOCKED
       )
       RETURNING "id", "kind", "vacancyId"`,
    );
    // node-postgres through TypeORM returns [rows, affected] for UPDATE
    const rows = (Array.isArray(raw) && Array.isArray(raw[0]) ? raw[0] : raw) as Claimed[];
    return rows[0] ?? null;
  }

  private async execute({ id, kind, vacancyId }: Claimed) {
    try {
      const result = await this.handle(kind, vacancyId);
      await this.jobs.update(id, {
        status: 'done',
        result: result as object,
        finishedAt: () => 'now()',
      });
    } catch (error) {
      const errorCode = toErrorCode(error);
      if (errorCode === 'failed') this.logger.error(`Job ${id} (${kind}) failed: ${String(error)}`);
      await this.jobs.update(id, {
        status: 'failed',
        error: error instanceof Error ? error.message : String(error),
        errorCode,
        finishedAt: () => 'now()',
      });
    }
  }

  private handle(kind: JobKind, vacancyId: string): Promise<unknown> {
    switch (kind) {
      case 'extract-requirements':
        return this.extraction.extractRequirements(vacancyId);
      case 'analyze-fit':
        return this.analyses.create(vacancyId);
      case 'draft-cover-letter':
        return this.coverLetters.create(vacancyId);
    }
  }

  /** Fails jobs a dead process left running, and drops old rows (like llm_calls). */
  private async sweep() {
    this.lastSweep = Date.now();
    await this.jobs.update(
      { status: 'running', startedAt: LessThan(new Date(Date.now() - STALE_RUNNING_MS)) },
      {
        status: 'failed',
        error: 'The job was interrupted, try again',
        errorCode: 'failed',
        finishedAt: () => 'now()',
      },
    );
    await this.jobs.delete({ createdAt: LessThan(new Date(Date.now() - KEEP_MS)) });
  }
}

function toErrorCode(error: unknown): JobErrorCode {
  if (error instanceof LlmQuotaError) return 'quota';
  if (error instanceof HttpException) {
    switch (error.getStatus()) {
      case 400:
        return 'bad-request';
      case 404:
        return 'not-found';
      case 429:
        return 'quota';
      case 503:
        return 'no-provider';
    }
  }
  return 'failed';
}
