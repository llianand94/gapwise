import { Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CoverLettersService } from './cover-letters.service.js';

@Controller()
export class CoverLettersController {
  constructor(private readonly coverLettersService: CoverLettersService) {}

  @Post('vacancies/:vacancyId/cover-letters')
  create(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.coverLettersService.create(vacancyId);
  }

  @Get('vacancies/:vacancyId/cover-letters')
  findByVacancy(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.coverLettersService.findByVacancy(vacancyId);
  }

  @Delete('cover-letters/:id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.coverLettersService.remove(id);
  }
}
