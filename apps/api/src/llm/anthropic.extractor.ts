import Anthropic from '@anthropic-ai/sdk';
import {
  ExtractionFailedError,
  OUTPUT_SCHEMA,
  parseRequirements,
  RequirementExtractor,
  SYSTEM_PROMPT,
  VacancyText,
  vacancyPrompt,
} from './requirement-extractor.js';

export class AnthropicExtractor implements RequirementExtractor {
  readonly source = 'anthropic';
  private readonly client: Anthropic;

  constructor(
    apiKey: string,
    private readonly model: string,
  ) {
    this.client = new Anthropic({ apiKey });
  }

  async extract(vacancy: VacancyText): Promise<string[]> {
    let response;
    try {
      response = await this.client.beta.messages.create({
        model: this.model,
        max_tokens: 4000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: SYSTEM_PROMPT,
        output_config: { effort: 'low', format: { type: 'json_schema', schema: OUTPUT_SCHEMA } },
        messages: [{ role: 'user', content: vacancyPrompt(vacancy) }],
      });
    } catch (error) {
      throw new ExtractionFailedError(
        `Anthropic request failed: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
    if (response.stop_reason === 'refusal' || response.stop_reason === 'max_tokens') {
      throw new ExtractionFailedError(`Anthropic stopped with: ${response.stop_reason}`);
    }
    const text = response.content.find((b) => b.type === 'text');
    if (!text || text.type !== 'text')
      throw new ExtractionFailedError('Anthropic returned no text');
    return parseRequirements(text.text);
  }
}
