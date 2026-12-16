import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AnthropicClient } from './anthropic.client.js';
import { GeminiClient } from './gemini.client.js';
import { LlmClient } from './llm-client.js';

const logger = new Logger('Llm');

/** The client picked by LLM_PROVIDER, or null when it is `dictionary`, unknown or has no key. */
export function createLlmClient(config: ConfigService): LlmClient | null {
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
