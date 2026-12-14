import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { ApplicationsController } from './applications.controller.js';
import { ApplicationsService } from './applications.service.js';
import { JobApplication } from './job-application.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([JobApplication, Vacancy])],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}
