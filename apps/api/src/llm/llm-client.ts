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
export class LlmError extends Error {}
