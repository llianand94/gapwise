import Anthropic from '@anthropic-ai/sdk';
import { JsonRequest, LlmClient, LlmError, requestFailure } from './llm-client.js';

export class AnthropicClient implements LlmClient {
  readonly source = 'anthropic';
  private readonly client: Anthropic;

  constructor(
    apiKey: string,
    private readonly model: string,
  ) {
    this.client = new Anthropic({ apiKey });
  }

  async completeJson({ system, prompt, schema, maxTokens = 4000, effort = 'low' }: JsonRequest) {
    let response;
    try {
      response = await this.client.beta.messages.create({
        model: this.model,
        max_tokens: maxTokens,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system,
        output_config: { effort, format: { type: 'json_schema', schema } },
        messages: [{ role: 'user', content: prompt }],
      });
    } catch (error) {
      throw new LlmError(
        `Anthropic request failed: ${error instanceof Error ? error.message : String(error)}`,
        requestFailure(error, (error as Anthropic.APIError).headers?.get?.('retry-after')),
      );
    }
    if (response.stop_reason === 'refusal' || response.stop_reason === 'max_tokens') {
      throw new LlmError(`Anthropic stopped with: ${response.stop_reason}`);
    }
    const text = response.content.find((b) => b.type === 'text');
    if (!text || text.type !== 'text') throw new LlmError('Anthropic returned no text');
    return text.text;
  }
}
