import type { JsonRequest, LlmClient } from './llm-client.js';
import type { LlmQuota } from './llm-quota.service.js';

/** Counts every call against the quota before it reaches the provider. */
export class QuotaLlmClient implements LlmClient {
  constructor(
    private readonly inner: LlmClient,
    private readonly quota: LlmQuota,
  ) {}

  get source() {
    return this.inner.source;
  }

  async completeJson(request: JsonRequest): Promise<string> {
    await this.quota.take();
    return this.inner.completeJson(request);
  }
}
