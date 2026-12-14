import { SKILL_LEVELS, type SkillLevel } from '@gapwise/shared';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateSkillDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(60)
  years?: number;

  @IsOptional()
  @IsIn(SKILL_LEVELS)
  level?: SkillLevel;

  @IsOptional()
  @IsBoolean()
  confirmed?: boolean;
}
