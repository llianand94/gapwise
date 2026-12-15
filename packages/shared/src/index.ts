export const APPLICATION_STATUSES = [
  'applied',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface Vacancy {
  id: string;
  title: string;
  company: string;
  description: string;
  url: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  vacancyId: string;
  status: ApplicationStatus;
  appliedAt: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export const SKILL_LEVELS = ['basic', 'working', 'strong'] as const;

export type SkillLevel = (typeof SKILL_LEVELS)[number];

export interface Skill {
  id: string;
  name: string;
  slug: string;
  years: number | null;
  level: SkillLevel | null;
  confirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VacancyRequirement {
  id: string;
  vacancyId: string;
  name: string;
  slug: string;
  /** True when a confirmed skill with the same slug exists in the profile. */
  matched: boolean;
  createdAt: string;
}
