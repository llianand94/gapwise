import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnthropicExtractor } from '../llm/anthropic.extractor.js';
import { DictionaryExtractor } from '../llm/dictionary.extractor.js';
import { GeminiExtractor } from '../llm/gemini.extractor.js';
import { RequirementExtractor } from '../llm/requirement-extractor.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';

export interface ExtractionResult {
  names: string[];
  source: RequirementExtractor['source'];
}

@Injectable()
export class ExtractionService {
  private readonly logger = new Logger(ExtractionService.name);
  private readonly extractor: RequirementExtractor;
  private readonly fallback = new DictionaryExtractor();

  constructor(
    config: ConfigService,
    @InjectRepository(Vacancy) private readonly vacancies: Repository<Vacancy>,
  ) {
    this.extractor = this.createExtractor(config);
  }

  async extractRequirements(vacancyId: string): Promise<ExtractionResult> {
    const vacancy = await this.vacancies.findOneBy({ id: vacancyId });
    if (!vacancy) throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    if (!vacancy.description.trim()) return { names: [], source: this.fallback.source };

    try {
      return { names: await this.extractor.extract(vacancy), source: this.extractor.source };
    } catch (error) {
      // LLM failed or rate-limited: degrade to the dictionary instead of failing the request
      this.logger.warn(`${this.extractor.source} failed, using dictionary: ${String(error)}`);
      return { names: await this.fallback.extract(vacancy), source: this.fallback.source };
    }
  }

  private createExtractor(config: ConfigService): RequirementExtractor {
    const provider = config.get<string>('LLM_PROVIDER') || 'dictionary';
    const apiKey = config.get<string>(
      provider === 'gemini' ? 'GEMINI_API_KEY' : 'ANTHROPIC_API_KEY',
    );

    if (provider === 'gemini' && apiKey) {
      return new GeminiExtractor(
        apiKey,
        config.get<string>('GEMINI_MODEL') || 'gemini-3.5-flash-lite',
      );
    }
    if (provider === 'anthropic' && apiKey) {
      return new AnthropicExtractor(
        apiKey,
        config.get<string>('ANTHROPIC_MODEL') || 'claude-opus-5-5',
      );
    }
    if (provider !== 'dictionary') {
      this.logger.warn(
        `LLM_PROVIDER=${provider} is not usable (unknown or no API key), using dictionary`,
      );
    }
    return this.fallback;
  }
}
