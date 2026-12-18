import {
  BadGatewayException,
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalysesService } from '../analyses/analyses.service.js';
import { createLlmClient } from '../llm/llm.factory.js';
import { LlmQuota, LlmQuotaError } from '../llm/llm-quota.service.js';
import { LlmError } from '../llm/llm-client.js';
import {
  CoverLetterDraft,
  CoverLetterInput,
  CoverLetterWriter,
  LlmCoverLetterWriter,
} from '../llm/cover-letter-writer.js';
import { ProfileFact } from '../profile-facts/profile-fact.entity.js';
import { Skill } from '../skills/skill.entity.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { CoverLetter } from './cover-letter.entity.js';

@Injectable()
export class CoverLettersService {
  // no non-AI fallback: without a client there is no letter at all
  private readonly writer: CoverLetterWriter | null;

  constructor(
    config: ConfigService,
    quota: LlmQuota,
    private readonly analyses: AnalysesService,
    @InjectRepository(CoverLetter) private readonly letters: Repository<CoverLetter>,
    @InjectRepository(Vacancy) private readonly vacancies: Repository<Vacancy>,
    @InjectRepository(Skill) private readonly skills: Repository<Skill>,
    @InjectRepository(ProfileFact) private readonly facts: Repository<ProfileFact>,
  ) {
    const client = createLlmClient(config, quota);
    this.writer = client ? new LlmCoverLetterWriter(client) : null;
  }

  /** The cheap checks `create` starts with, so a job can fail fast before it is queued. */
  async assertCanCreate(vacancyId: string) {
    if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
    const [latest] = await this.analyses.findByVacancy(vacancyId);
    if (!latest) {
      throw new BadRequestException('Run the fit analysis before drafting a cover letter');
    }
    const [skills, facts] = await Promise.all([
      this.skills.countBy({ confirmed: true }),
      this.facts.countBy({ confirmed: true }),
    ]);
    if (skills === 0 && facts === 0) {
      throw new BadRequestException('Confirm some skills or facts in your profile first');
    }
  }

  async create(vacancyId: string) {
    const vacancy = await this.vacancies.findOneBy({ id: vacancyId });
    if (!vacancy) throw new NotFoundException(`Vacancy ${vacancyId} not found`);

    const [latest] = await this.analyses.findByVacancy(vacancyId);
    if (!latest) {
      throw new BadRequestException('Run the fit analysis before drafting a cover letter');
    }

    // only confirmed entries ever reach the writer
    const [skills, facts] = await Promise.all([
      this.skills.findBy({ confirmed: true }),
      this.facts.findBy({ confirmed: true }),
    ]);
    if (skills.length === 0 && facts.length === 0) {
      throw new BadRequestException('Confirm some skills or facts in your profile first');
    }
    if (!this.writer) {
      throw new ServiceUnavailableException('No AI provider is configured');
    }

    const input: CoverLetterInput = {
      vacancy: { title: vacancy.title, company: vacancy.company, description: vacancy.description },
      covered: latest.requirements.flatMap((r) =>
        r.covered && r.evidence ? [{ requirement: r.requirement, evidence: r.evidence }] : [],
      ),
      highlights: latest.highlights,
      gaps: latest.gaps,
      skills: skills.map(({ id, name, years, level }) => ({ id, name, years, level })),
      facts: facts.map(({ id, kind, title, details }) => ({ id, kind, title, details })),
    };

    let draft: CoverLetterDraft;
    try {
      draft = await this.writer.draft(input);
    } catch (error) {
      if (error instanceof LlmQuotaError) {
        throw new HttpException(error.message, HttpStatus.TOO_MANY_REQUESTS);
      }
      if (error instanceof LlmError) throw new BadGatewayException(error.message);
      throw error;
    }

    return this.letters.save(
      this.letters.create({
        vacancyId,
        analysisId: latest.id,
        provider: this.writer.source,
        text: draft.text,
        claims: draft.claims,
        gaps: latest.gaps,
      }),
    );
  }

  async findByVacancy(vacancyId: string) {
    if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
    return this.letters.find({ where: { vacancyId }, order: { createdAt: 'DESC' } });
  }

  async remove(id: string) {
    const letter = await this.letters.findOneBy({ id });
    if (!letter) throw new NotFoundException(`Cover letter ${id} not found`);
    await this.letters.remove(letter);
  }
}
