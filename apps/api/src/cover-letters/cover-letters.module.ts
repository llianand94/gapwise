import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysesModule } from '../analyses/analyses.module.js';
import { ProfileFact } from '../profile-facts/profile-fact.entity.js';
import { Skill } from '../skills/skill.entity.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { CoverLetter } from './cover-letter.entity.js';
import { CoverLettersController } from './cover-letters.controller.js';
import { CoverLettersService } from './cover-letters.service.js';

@Module({
  imports: [AnalysesModule, TypeOrmModule.forFeature([CoverLetter, Vacancy, Skill, ProfileFact])],
  controllers: [CoverLettersController],
  providers: [CoverLettersService],
  exports: [CoverLettersService],
})
export class CoverLettersModule {}
