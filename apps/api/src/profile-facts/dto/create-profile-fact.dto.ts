import { PROFILE_FACT_KINDS, type ProfileFactKind } from '@gapwise/shared';
import { IsBoolean, IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProfileFactDto {
  @IsIn(PROFILE_FACT_KINDS)
  kind!: ProfileFactKind;

  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsString()
  details?: string;

  @IsOptional()
  @IsBoolean()
  confirmed?: boolean;
}
