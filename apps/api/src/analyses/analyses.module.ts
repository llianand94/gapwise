import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileFact } from '../profile-facts/profile-fact.entity.js';
import { VacancyRequirement } from '../requirements/vacancy-requirement.entity.js';
import { Skill } from '../skills/skill.entity.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { AnalysesController } from './analyses.controller.js';
import { AnalysesService } from './analyses.service.js';
import { Analysis } from './analysis.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Analysis, Vacancy, VacancyRequirement, Skill, ProfileFact])],
  controllers: [AnalysesController],
  providers: [AnalysesService],
  exports: [AnalysesService],
})
export class AnalysesModule {}
