import { Controller, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ExtractionService } from './extraction.service.js';

@Controller()
export class ExtractionController {
  constructor(private readonly extractionService: ExtractionService) {}

  // Returns suggestions only; the user confirms them via POST vacancies/:id/requirements.
  @Post('vacancies/:vacancyId/requirements/extract')
  extract(@Param('vacancyId', ParseUUIDPipe) vacancyId: string) {
    return this.extractionService.extractRequirements(vacancyId);
  }
}
