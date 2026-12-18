import { GoogleGenAI } from '@google/genai';
import { JsonRequest, LlmClient, LlmError, requestFailure } from './llm-client.js';

export class GeminiClient implements LlmClient {
  readonly source = 'gemini';
  private readonly ai: GoogleGenAI;

  constructor(
    apiKey: string,
    private readonly model: string,
  ) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async completeJson({ system, prompt, schema, maxTokens = 2000 }: JsonRequest) {
    let text: string | undefined;
    try {
      const response = await this.ai.models.generateContent({
        model: this.model,
        contents: prompt,
        config: {
          systemInstruction: system,
          responseMimeType: 'application/json',
          responseJsonSchema: schema,
          maxOutputTokens: maxTokens,
        },
      });
      text = response.text;
    } catch (error) {
      throw new LlmError(
        `Gemini request failed: ${error instanceof Error ? error.message : String(error)}`,
        requestFailure(error),
      );
    }
    if (!text) throw new LlmError('Gemini returned no text');
    return text;
  }
}
