import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateVacancyDto } from './dto/create-vacancy.dto.js';
import { UpdateVacancyDto } from './dto/update-vacancy.dto.js';
import { Vacancy } from './vacancy.entity.js';

@Injectable()
export class VacanciesService {
  constructor(
    @InjectRepository(Vacancy)
    private readonly vacancies: Repository<Vacancy>,
  ) {}

  create(dto: CreateVacancyDto) {
    return this.vacancies.save(this.vacancies.create(dto));
  }

  findAll() {
    return this.vacancies.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const vacancy = await this.vacancies.findOneBy({ id });
    if (!vacancy) throw new NotFoundException(`Vacancy ${id} not found`);
    return vacancy;
  }

  async update(id: string, dto: UpdateVacancyDto) {
    const vacancy = await this.findOne(id);
    return this.vacancies.save(Object.assign(vacancy, dto));
  }

  async remove(id: string) {
    const vacancy = await this.findOne(id);
    await this.vacancies.remove(vacancy);
  }
}
