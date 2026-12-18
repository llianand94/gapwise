import { JOB_KINDS, type JobKind } from '@gapwise/shared';
import { IsIn } from 'class-validator';

export class CreateJobDto {
  @IsIn(JOB_KINDS)
  kind!: JobKind;
}
