import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DictionaryExtractor } from '../llm/dictionary.extractor.js';
import { createLlmClient } from '../llm/llm.factory.js';
import { LlmQuota } from '../llm/llm-quota.service.js';
import { LlmRequirementExtractor, RequirementExtractor } from '../llm/requirement-extractor.js';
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
    quota: LlmQuota,
    @InjectRepository(Vacancy) private readonly vacancies: Repository<Vacancy>,
  ) {
    const client = createLlmClient(config, quota);
    this.extractor = client ? new LlmRequirementExtractor(client) : this.fallback;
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
}
