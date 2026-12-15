import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CreateRequirementsDto } from './dto/create-requirements.dto.js';
import { RequirementsService } from './requirements.service.js';

@Controller()
export class RequirementsController {
  constructor(private readonly requirementsService: RequirementsService) {}

  @Post('vacancies/:vacancyId/requirements')
  add(@Param('vacancyId', ParseUUIDPipe) vacancyId: string, @Body() dto: CreateRequirementsDto) {
    return this.requirementsService.add(vacancyId, dto.names);
  }

  @Get('vacancies/:vacancyId/requirements')
  findByVacancy(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.requirementsService.findByVacancy(vacancyId);
  }

  @Delete('requirements/:id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.requirementsService.remove(id);
  }
}
