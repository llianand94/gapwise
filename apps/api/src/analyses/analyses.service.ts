import type { AnalysisProvider } from '@gapwise/shared';
import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  FitAnalyzer,
  FitInput,
  FitResult,
  LlmFitAnalyzer,
  RulesFitAnalyzer,
} from '../llm/fit-analyzer.js';
import { createLlmClient } from '../llm/llm.factory.js';
import { LlmQuota } from '../llm/llm-quota.service.js';
import { ProfileFact } from '../profile-facts/profile-fact.entity.js';
import { VacancyRequirement } from '../requirements/vacancy-requirement.entity.js';
import { Skill } from '../skills/skill.entity.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { Analysis } from './analysis.entity.js';

@Injectable()
export class AnalysesService {
  private readonly logger = new Logger(AnalysesService.name);
  private readonly rules = new RulesFitAnalyzer();
  private readonly analyzer: FitAnalyzer;

  constructor(
    config: ConfigService,
    quota: LlmQuota,
    @InjectRepository(Analysis) private readonly analyses: Repository<Analysis>,
    @InjectRepository(Vacancy) private readonly vacancies: Repository<Vacancy>,
    @InjectRepository(VacancyRequirement)
    private readonly requirements: Repository<VacancyRequirement>,
    @InjectRepository(Skill) private readonly skills: Repository<Skill>,
    @InjectRepository(ProfileFact) private readonly facts: Repository<ProfileFact>,
  ) {
    const client = createLlmClient(config, quota);
    this.analyzer = client ? new LlmFitAnalyzer(client) : this.rules;
  }

  /** The cheap checks `create` starts with, so a job can fail fast before it is queued. */
  async assertCanCreate(vacancyId: string) {
    if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
    if (!(await this.requirements.existsBy({ vacancyId }))) {
      throw new BadRequestException('Add requirements to the vacancy before analysing it');
    }
  }

  async create(vacancyId: string) {
    const vacancy = await this.vacancies.findOneBy({ id: vacancyId });
    if (!vacancy) throw new NotFoundException(`Vacancy ${vacancyId} not found`);

    const requirements = await this.requirements.find({
      where: { vacancyId },
      order: { createdAt: 'ASC', name: 'ASC' },
    });
    if (requirements.length === 0) {
      throw new BadRequestException('Add requirements to the vacancy before analysing it');
    }

    // only confirmed entries ever reach an analyzer
    const [skills, facts] = await Promise.all([
      this.skills.findBy({ confirmed: true }),
      this.facts.findBy({ confirmed: true }),
    ]);
    const input: FitInput = {
      vacancy: { title: vacancy.title, company: vacancy.company },
      requirements: requirements.map((r) => r.name),
      skills: skills.map(({ id, name, years, level }) => ({ id, name, years, level })),
      facts: facts.map(({ id, kind, title, details }) => ({ id, kind, title, details })),
    };

    const { source, result } = await this.run(input);
    return this.analyses.save(this.analyses.create({ vacancyId, provider: source, ...result }));
  }

  async findByVacancy(vacancyId: string) {
    if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
    return this.analyses.find({ where: { vacancyId }, order: { createdAt: 'DESC' } });
  }

  async remove(id: string) {
    const analysis = await this.analyses.findOneBy({ id });
    if (!analysis) throw new NotFoundException(`Analysis ${id} not found`);
    await this.analyses.remove(analysis);
  }

  /** No confirmed entries means nothing to ask a model about; a failing model degrades to rules. */
  private async run(input: FitInput): Promise<{ source: AnalysisProvider; result: FitResult }> {
    const nothingConfirmed = input.skills.length === 0 && input.facts.length === 0;
    if (!nothingConfirmed && this.analyzer !== this.rules) {
      try {
        return { source: this.analyzer.source, result: await this.analyzer.analyze(input) };
      } catch (error) {
        this.logger.warn(`${this.analyzer.source} failed, using rules: ${String(error)}`);
      }
    }
    return { source: this.rules.source, result: await this.rules.analyze(input) };
  }
}
