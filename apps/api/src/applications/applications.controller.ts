import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApplicationsService } from './applications.service.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { UpdateApplicationDto } from './dto/update-application.dto.js';

@Controller()
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post('vacancies/:vacancyId/applications')
  create(
    @Param('vacancyId', ParseUUIDPipe) vacancyId: string,
    @Body() dto: CreateApplicationDto,
  ) {
    return this.applicationsService.create(vacancyId, dto);
  }

  @Get('vacancies/:vacancyId/applications')
  findByVacancy(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.applicationsService.findByVacancy(vacancyId);
  }

  @Patch('applications/:id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateApplicationDto) {
    return this.applicationsService.update(id, dto);
  }

  @Delete('applications/:id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.applicationsService.remove(id);
  }
}
