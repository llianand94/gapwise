import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreateApplicationDto {
  @IsOptional()
  @IsIn(APPLICATION_STATUSES)
  status?: ApplicationStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
