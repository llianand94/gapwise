import { GoogleGenAI } from '@google/genai';
import {
  ExtractionFailedError,
  OUTPUT_SCHEMA,
  parseRequirements,
  RequirementExtractor,
  SYSTEM_PROMPT,
  VacancyText,
  vacancyPrompt,
} from './requirement-extractor.js';

export class GeminiExtractor implements RequirementExtractor {
  readonly source = 'gemini';
  private readonly ai: GoogleGenAI;

  constructor(
    apiKey: string,
    private readonly model: string,
  ) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async extract(vacancy: VacancyText): Promise<string[]> {
    let text: string | undefined;
    try {
      const response = await this.ai.models.generateContent({
        model: this.model,
        contents: vacancyPrompt(vacancy),
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: 'application/json',
          responseJsonSchema: OUTPUT_SCHEMA,
          maxOutputTokens: 2000,
        },
      });
      text = response.text;
    } catch (error) {
      throw new ExtractionFailedError(
        `Gemini request failed: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
    if (!text) throw new ExtractionFailedError('Gemini returned no text');
    return parseRequirements(text);
  }
}
