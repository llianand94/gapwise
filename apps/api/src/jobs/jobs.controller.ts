import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CreateJobDto } from './create-job.dto.js';
import { JobsService } from './jobs.service.js';

@Controller()
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  // 202: the work happens later; poll GET jobs/:id until the status is done or failed.
  @Post('vacancies/:vacancyId/jobs')
  @HttpCode(202)
  enqueue(@Param('vacancyId', ParseUUIDPipe) vacancyId: string, @Body() dto: CreateJobDto) {
    return this.jobsService.enqueue(vacancyId, dto.kind);
  }

  @Get('jobs/:id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.jobsService.findOne(id);
  }
}
