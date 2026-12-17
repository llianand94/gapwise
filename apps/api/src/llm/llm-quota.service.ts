import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, MoreThanOrEqual, Repository } from 'typeorm';
import { LlmCall } from './llm-call.entity.js';
import { LlmError } from './llm-client.js';

/** Thrown when a call would exceed the daily or per-minute limit. */
export class LlmQuotaError extends LlmError {}

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * MINUTE_MS;

/**
 * Caps the paid or rate-limited provider calls, so a public demo cannot burn the API key.
 * The counter lives in the database: the host restarts and sleeps, memory would reset.
 * LLM_DAILY_LIMIT (per UTC day, default 60) and LLM_MINUTE_LIMIT (default 6); 0 disables a limit.
 */
@Injectable()
export class LlmQuota {
  private readonly dailyLimit: number;
  private readonly minuteLimit: number;

  constructor(
    config: ConfigService,
    @InjectRepository(LlmCall) private readonly calls: Repository<LlmCall>,
  ) {
    this.dailyLimit = limit(config.get<string>('LLM_DAILY_LIMIT'), 60);
    this.minuteLimit = limit(config.get<string>('LLM_MINUTE_LIMIT'), 6);
  }

  /** Records one call, or throws LlmQuotaError when a limit is used up. */
  async take(): Promise<void> {
    const now = Date.now();
    if (this.dailyLimit > 0) {
      const startOfDay = new Date(now - (now % DAY_MS));
      const today = await this.calls.countBy({ createdAt: MoreThanOrEqual(startOfDay) });
      if (today >= this.dailyLimit) {
        throw new LlmQuotaError('Daily AI limit reached, try again tomorrow');
      }
    }
    if (this.minuteLimit > 0) {
      const recent = await this.calls.countBy({
        createdAt: MoreThanOrEqual(new Date(now - MINUTE_MS)),
      });
      if (recent >= this.minuteLimit) {
        throw new LlmQuotaError('Too many AI requests, wait a minute and try again');
      }
    }
    await this.calls.insert({});
    // old rows are of no use: keep the table at a day or two of calls
    await this.calls.delete({ createdAt: LessThan(new Date(now - 2 * DAY_MS)) });
  }
}

function limit(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return value && Number.isInteger(parsed) && parsed >= 0 ? parsed : fallback;
}
