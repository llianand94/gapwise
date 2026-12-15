import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CreateProfileFactDto } from './dto/create-profile-fact.dto.js';
import { UpdateProfileFactDto } from './dto/update-profile-fact.dto.js';
import { ProfileFactsService } from './profile-facts.service.js';

@Controller('profile-facts')
export class ProfileFactsController {
  constructor(private readonly profileFactsService: ProfileFactsService) {}

  @Post()
  create(@Body() dto: CreateProfileFactDto) {
    return this.profileFactsService.create(dto);
  }

  @Get()
  findAll() {
    return this.profileFactsService.findAll();
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProfileFactDto) {
    return this.profileFactsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.profileFactsService.remove(id);
  }
}
