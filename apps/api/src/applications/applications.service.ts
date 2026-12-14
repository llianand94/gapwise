import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { UpdateApplicationDto } from './dto/update-application.dto.js';
import { JobApplication } from './job-application.entity.js';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(JobApplication)
    private readonly applications: Repository<JobApplication>,
    @InjectRepository(Vacancy)
    private readonly vacancies: Repository<Vacancy>,
  ) {}

  async create(vacancyId: string, dto: CreateApplicationDto) {
    await this.assertVacancyExists(vacancyId);
    const application = this.applications.create({ vacancyId });
    return this.applications.save(Object.assign(application, dto));
  }

  async findByVacancy(vacancyId: string) {
    await this.assertVacancyExists(vacancyId);
    return this.applications.find({
      where: { vacancyId },
      order: { appliedAt: 'DESC' },
    });
  }

  async update(id: string, dto: UpdateApplicationDto) {
    const application = await this.findOne(id);
    return this.applications.save(Object.assign(application, dto));
  }

  async remove(id: string) {
    const application = await this.findOne(id);
    await this.applications.remove(application);
  }

  private async findOne(id: string) {
    const application = await this.applications.findOneBy({ id });
    if (!application) throw new NotFoundException(`Application ${id} not found`);
    return application;
  }

  private async assertVacancyExists(vacancyId: string) {
    if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
  }
}
