import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSkillDto } from './dto/create-skill.dto.js';
import { UpdateSkillDto } from './dto/update-skill.dto.js';
import { Skill } from './skill.entity.js';
import { slugify } from './slugify.js';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skills: Repository<Skill>,
  ) {}

  async create(dto: CreateSkillDto) {
    const name = dto.name.trim();
    const slug = await this.uniqueSlug(name);
    return this.skills.save(Object.assign(this.skills.create({ name, slug }), dto, { name, slug }));
  }

  findAll() {
    return this.skills.find({ order: { name: 'ASC' } });
  }

  async update(id: string, dto: UpdateSkillDto) {
    const skill = await this.findOne(id);
    if (dto.name !== undefined) {
      dto.name = dto.name.trim();
      skill.slug = await this.uniqueSlug(dto.name, id);
    }
    return this.skills.save(Object.assign(skill, dto));
  }

  async remove(id: string) {
    await this.skills.remove(await this.findOne(id));
  }

  private async findOne(id: string) {
    const skill = await this.skills.findOneBy({ id });
    if (!skill) throw new NotFoundException(`Skill ${id} not found`);
    return skill;
  }

  /** Slug of the name, or 409 when another skill already has it. */
  private async uniqueSlug(name: string, ignoreId?: string) {
    const slug = slugify(name);
    if (!slug) throw new BadRequestException(`"${name}" has no usable letters or digits`);
    const existing = await this.skills.findOneBy({ slug });
    if (existing && existing.id !== ignoreId) {
      throw new ConflictException(`Skill "${existing.name}" already exists`);
    }
    return slug;
  }
}
