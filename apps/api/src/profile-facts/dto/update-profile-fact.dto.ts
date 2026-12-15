import { PartialType } from '@nestjs/mapped-types';
import { CreateProfileFactDto } from './create-profile-fact.dto.js';

export class UpdateProfileFactDto extends PartialType(CreateProfileFactDto) {}
