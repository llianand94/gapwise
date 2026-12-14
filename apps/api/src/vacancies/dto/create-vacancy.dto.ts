import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateVacancyDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  company!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsOptional()
  @IsUrl()
  url?: string;
}
