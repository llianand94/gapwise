export type LlmSource = 'gemini' | 'anthropic';

export interface JsonRequest {
  system: string;
  prompt: string;
  /** JSON schema the answer must follow. */
  schema: Record<string, unknown>;
  maxTokens?: number;
  /** Reasoning depth where the provider supports it. */
  effort?: 'low' | 'medium';
}

export interface LlmClient {
  readonly source: LlmSource;
  /** Returns the model's answer as JSON text. Throws LlmError on any provider failure. */
  completeJson(request: JsonRequest): Promise<string>;
}

// Thrown for provider failures and unusable answers; callers fall back to non-LLM logic on it.
export interface LlmErrorDetails {
  /** HTTP status of the provider response, when there was one. */
  status?: number;
  /** Delay the provider asked for before retrying, in ms. */
  retryAfterMs?: number;
  /** The request never got a response (DNS, reset, timeout). */
  network?: boolean;
}

export class LlmError extends Error {
  readonly status?: number;
  readonly retryAfterMs?: number;
  readonly network?: boolean;

  constructor(message: string, details: LlmErrorDetails = {}) {
    super(message);
    this.status = details.status;
    this.retryAfterMs = details.retryAfterMs;
    this.network = details.network;
  }
}

/** Describes a failed provider request: the HTTP status (if any) and the delay it suggests. */
export function requestFailure(error: unknown, retryAfterHeader?: string | null): LlmErrorDetails {
  const status = (error as { status?: unknown } | null)?.status;
  const message = error instanceof Error ? error.message : String(error);
  if (typeof status !== 'number') return { network: true };
  // Gemini: `"retryDelay":"2s"` or "Please retry in 2.33s"; Anthropic: Retry-After seconds header
  const seconds =
    Number(retryAfterHeader) ||
    Number(/"retryDelay"\s*:\s*"([\d.]+)s"/.exec(message)?.[1]) ||
    Number(/retry in ([\d.]+)s/i.exec(message)?.[1]);
  return { status, retryAfterMs: seconds > 0 ? Math.round(seconds * 1000) : undefined };
}
