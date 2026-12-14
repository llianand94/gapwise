import type { VacancyStatus } from '@gapwise/shared';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const status: VacancyStatus = 'saved';
    return `Hello World! ${status}`;
  }
}
