import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JobApplication } from './job-application.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([JobApplication])],
})
export class ApplicationsModule {}
