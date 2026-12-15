import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProfileFactDto } from './dto/create-profile-fact.dto.js';
import { UpdateProfileFactDto } from './dto/update-profile-fact.dto.js';
import { ProfileFact } from './profile-fact.entity.js';

@Injectable()
export class ProfileFactsService {
  constructor(
    @InjectRepository(ProfileFact)
    private readonly facts: Repository<ProfileFact>,
  ) {}

  create(dto: CreateProfileFactDto) {
    return this.facts.save(Object.assign(this.facts.create(), dto, { title: dto.title.trim() }));
  }

  findAll() {
    return this.facts.find({ order: { kind: 'ASC', createdAt: 'DESC' } });
  }

  async update(id: string, dto: UpdateProfileFactDto) {
    const fact = await this.findOne(id);
    if (dto.title !== undefined) dto.title = dto.title.trim();
    return this.facts.save(Object.assign(fact, dto));
  }

  async remove(id: string) {
    await this.facts.remove(await this.findOne(id));
  }

  private async findOne(id: string) {
    const fact = await this.facts.findOneBy({ id });
    if (!fact) throw new NotFoundException(`Profile fact ${id} not found`);
    return fact;
  }
}
