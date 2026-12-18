import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysesModule } from '../analyses/analyses.module.js';
import { CoverLettersModule } from '../cover-letters/cover-letters.module.js';
import { ExtractionModule } from '../extraction/extraction.module.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { Job } from './job.entity.js';
import { JobRunner } from './job-runner.service.js';
import { JobsController } from './jobs.controller.js';
import { JobsService } from './jobs.service.js';

@Module({
  imports: [
    AnalysesModule,
    CoverLettersModule,
    ExtractionModule,
    TypeOrmModule.forFeature([Job, Vacancy]),
  ],
  controllers: [JobsController],
  providers: [JobsService, JobRunner],
})
export class JobsModule {}
