import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { ApiKeyGuard } from './auth/api-key.guard.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JobsModule } from './jobs/jobs.module.js';
import { LlmModule } from './llm/llm.module.js';
import { ExtractionModule } from './extraction/extraction.module.js';
import { AnalysesModule } from './analyses/analyses.module.js';
import { CoverLettersModule } from './cover-letters/cover-letters.module.js';
import { ApplicationsModule } from './applications/applications.module.js';
import { ProfileFactsModule } from './profile-facts/profile-facts.module.js';
import { RequirementsModule } from './requirements/requirements.module.js';
import { SkillsModule } from './skills/skills.module.js';
import { VacanciesModule } from './vacancies/vacancies.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.getOrThrow<string>('DATABASE_URL'),
        autoLoadEntities: true,
        uuidExtension: 'pgcrypto',
      }),
    }),
    LlmModule,
    VacanciesModule,
    ApplicationsModule,
    SkillsModule,
    ProfileFactsModule,
    AnalysesModule,
    CoverLettersModule,
    RequirementsModule,
    ExtractionModule,
    JobsModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: ApiKeyGuard }],
})
export class AppModule {}
