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
