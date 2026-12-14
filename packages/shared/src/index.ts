export const VACANCY_STATUSES = [
  "saved",
  "applied",
  "interview",
  "offer",
  "rejected",
] as const;

export type VacancyStatus = (typeof VACANCY_STATUSES)[number];
