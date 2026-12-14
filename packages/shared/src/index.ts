export const VACANCY_STATUSES = [
  "saved",
  "applied",
  "interview",
  "offer",
  "rejected",
] as const;

export type VacancyStatus = (typeof VACANCY_STATUSES)[number];

export interface Vacancy {
  id: string;
  title: string;
  company: string;
  description: string;
  url: string | null;
  status: VacancyStatus;
  createdAt: string;
  updatedAt: string;
}
