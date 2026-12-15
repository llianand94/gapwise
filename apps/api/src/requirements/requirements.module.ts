import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Skill } from '../skills/skill.entity.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { RequirementsController } from './requirements.controller.js';
import { RequirementsService } from './requirements.service.js';
import { VacancyRequirement } from './vacancy-requirement.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([VacancyRequirement, Vacancy, Skill])],
  controllers: [RequirementsController],
  providers: [RequirementsService],
})
export class RequirementsModule {}
