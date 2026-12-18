import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AnthropicClient } from './anthropic.client.js';
import { GeminiClient } from './gemini.client.js';
import { LlmClient } from './llm-client.js';
import type { LlmQuota } from './llm-quota.service.js';
import { QuotaLlmClient } from './quota-llm-client.js';
import { RetryLlmClient } from './retry-llm-client.js';

const logger = new Logger('Llm');

/**
 * The client picked by LLM_PROVIDER, or null when it is `dictionary`, unknown or has no key.
 * Every logical call counts once against the quota; transient failures are retried inside it.
 */
export function createLlmClient(config: ConfigService, quota: LlmQuota): LlmClient | null {
  const client = createProviderClient(config);
  return client && new QuotaLlmClient(new RetryLlmClient(client), quota);
}

function createProviderClient(config: ConfigService): LlmClient | null {
  const provider = config.get<string>('LLM_PROVIDER') || 'dictionary';
  const apiKey = config.get<string>(provider === 'gemini' ? 'GEMINI_API_KEY' : 'ANTHROPIC_API_KEY');

  if (provider === 'gemini' && apiKey) {
    return new GeminiClient(apiKey, config.get<string>('GEMINI_MODEL') || 'gemini-3.5-flash-lite');
  }
  if (provider === 'anthropic' && apiKey) {
    return new AnthropicClient(apiKey, config.get<string>('ANTHROPIC_MODEL') || 'claude-opus-5-5');
  }
  if (provider !== 'dictionary') {
    logger.warn(`LLM_PROVIDER=${provider} is not usable (unknown or no API key), using fallbacks`);
  }
  return null;
}
