import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Skill } from '../skills/skill.entity.js';
import { slugify } from '../skills/slugify.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';
import { VacancyRequirement } from './vacancy-requirement.entity.js';

@Injectable()
export class RequirementsService {
  constructor(
    @InjectRepository(VacancyRequirement)
    private readonly requirements: Repository<VacancyRequirement>,
    @InjectRepository(Vacancy)
    private readonly vacancies: Repository<Vacancy>,
    @InjectRepository(Skill)
    private readonly skills: Repository<Skill>,
  ) {}

  /** Adds the names that are not on the vacancy yet; returns the whole list. */
  async add(vacancyId: string, names: string[]) {
    await this.assertVacancyExists(vacancyId);

    // one row per slug (first spelling wins); slugs already on the vacancy are skipped by the DB
    const rows = new Map<string, { vacancyId: string; name: string; slug: string }>();
    for (const raw of names) {
      const name = raw.trim();
      const slug = slugify(name);
      if (slug && !rows.has(slug)) rows.set(slug, { vacancyId, name, slug });
    }
    if (rows.size > 0) {
      await this.requirements
        .createQueryBuilder()
        .insert()
        .values([...rows.values()])
        .orIgnore()
        .execute();
    }

    return this.listWithMatches(vacancyId);
  }

  async findByVacancy(vacancyId: string) {
    await this.assertVacancyExists(vacancyId);
    return this.listWithMatches(vacancyId);
  }

  async remove(id: string) {
    const requirement = await this.requirements.findOneBy({ id });
    if (!requirement) throw new NotFoundException(`Requirement ${id} not found`);
    await this.requirements.remove(requirement);
  }

  private async listWithMatches(vacancyId: string) {
    const [requirements, confirmed] = await Promise.all([
      this.requirements.find({ where: { vacancyId }, order: { createdAt: 'ASC', name: 'ASC' } }),
      this.skills.findBy({ confirmed: true }),
    ]);
    const known = new Set(confirmed.map((s) => s.slug));

    return requirements.map(({ id, vacancyId, name, slug, createdAt }) => ({
      id,
      vacancyId,
      name,
      slug,
      matched: known.has(slug),
      createdAt,
    }));
  }

  private async assertVacancyExists(vacancyId: string) {
    if (!(await this.vacancies.existsBy({ id: vacancyId }))) {
      throw new NotFoundException(`Vacancy ${vacancyId} not found`);
    }
  }
}
