import { Logger } from '@nestjs/common';
import { LlmError, type JsonRequest, type LlmClient } from './llm-client.js';

const TRANSIENT_STATUSES = new Set([429, 500, 502, 503, 504]);
const MAX_RETRIES = 2;
const FALLBACK_DELAYS_MS = [1500, 3000];
/** A provider-suggested delay longer than this is not worth waiting for on a sync endpoint. */
const MAX_SUGGESTED_DELAY_MS = 6000;
/** Total wait added to one call; sync endpoints run behind request timeouts. */
const MAX_TOTAL_WAIT_MS = 8000;

export interface RetryOptions {
  /** Replaceable so tests do not really wait. */
  sleep?: (ms: number) => Promise<void>;
  logger?: Pick<Logger, 'warn'>;
}

const realSleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function isTransient(error: unknown): error is LlmError {
  if (!(error instanceof LlmError)) return false;
  if (error.network) return true;
  return error.status !== undefined && TRANSIENT_STATUSES.has(error.status);
}

/** Retries transient provider failures (503, 429, 5xx, network); everything else is rethrown. */
export class RetryLlmClient implements LlmClient {
  private readonly sleep: (ms: number) => Promise<void>;
  private readonly logger: Pick<Logger, 'warn'>;

  constructor(
    private readonly inner: LlmClient,
    options: RetryOptions = {},
  ) {
    this.sleep = options.sleep ?? realSleep;
    this.logger = options.logger ?? new Logger('Llm');
  }

  get source() {
    return this.inner.source;
  }

  async completeJson(request: JsonRequest): Promise<string> {
    let waited = 0;
    for (let attempt = 1; ; attempt++) {
      try {
        return await this.inner.completeJson(request);
      } catch (error) {
        if (attempt > MAX_RETRIES || !isTransient(error)) throw error;
        const suggested = error.retryAfterMs;
        const delay =
          suggested !== undefined &&
          suggested <= MAX_SUGGESTED_DELAY_MS &&
          waited + suggested <= MAX_TOTAL_WAIT_MS
            ? suggested
            : FALLBACK_DELAYS_MS[attempt - 1];
        const label = error.network ? 'network error' : `HTTP ${error.status}`;
        this.logger.warn(
          `${this.inner.source[0].toUpperCase()}${this.inner.source.slice(1)} ${label}, retrying in ${delay} ms (attempt ${attempt}/${MAX_RETRIES})`,
        );
        waited += delay;
        await this.sleep(delay);
      }
    }
  }
}
