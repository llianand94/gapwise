import type { ApplicationStatus, JobApplication } from '@gapwise/shared';
import { cache } from 'react';
import { apiFetch } from '@/lib/http';

/** Cached per request: several sections of one page ask for the same list. */
export const getApplications = cache((vacancyId: string) =>
  apiFetch<JobApplication[]>(`/vacancies/${vacancyId}/applications`, { cached: true }),
);

export function createApplication(
  vacancyId: string,
  input: { status?: ApplicationStatus; notes?: string } = {},
) {
  return apiFetch<JobApplication>(`/vacancies/${vacancyId}/applications`, {
    method: 'POST',
    body: input,
  });
}

export function updateApplication(
  id: string,
  input: { status?: ApplicationStatus; notes?: string },
) {
  return apiFetch<JobApplication>(`/applications/${id}`, { method: 'PATCH', body: input });
}

export function deleteApplication(id: string) {
  return apiFetch<void>(`/applications/${id}`, { method: 'DELETE' });
}
