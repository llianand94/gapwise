import { Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { AnalysesService } from './analyses.service.js';

@Controller()
export class AnalysesController {
  constructor(private readonly analysesService: AnalysesService) {}

  @Post('vacancies/:vacancyId/analyses')
  create(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.analysesService.create(vacancyId);
  }

  @Get('vacancies/:vacancyId/analyses')
  findByVacancy(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.analysesService.findByVacancy(vacancyId);
  }

  @Delete('analyses/:id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.analysesService.remove(id);
  }
}
