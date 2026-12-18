import type { JobKind } from '@gapwise/shared';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalysesService } from '../analyses/analyses.service.js';
import { CoverLettersService } from '../cover-letters/cover-letters.service.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { Job } from './job.entity.js';

@Injectable()
export class JobsService {
  constructor(
    private readonly analyses: AnalysesService,
    private readonly coverLetters: CoverLettersService,
    @InjectRepository(Job) private readonly jobs: Repository<Job>,
    @InjectRepository(Vacancy) private readonly vacancies: Repository<Vacancy>,
  ) {}

  /** Runs the same cheap checks as the synchronous endpoint, so 400/404 come back immediately. */
  async enqueue(vacancyId: string, kind: JobKind) {
    if (kind === 'analyze-fit') await this.analyses.assertCanCreate(vacancyId);
    else if (kind === 'draft-cover-letter') await this.coverLetters.assertCanCreate(vacancyId);
    else if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
    const job = await this.jobs.save(this.jobs.create({ vacancyId, kind }));
    return { id: job.id, status: job.status };
  }

  async findOne(id: string) {
    const job = await this.jobs.findOneBy({ id });
    if (!job) throw new NotFoundException(`Job ${id} not found`);
    return job;
  }
}
