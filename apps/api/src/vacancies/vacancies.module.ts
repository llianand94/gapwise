import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vacancy } from './vacancy.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Vacancy])],
})
export class VacanciesModule {}
