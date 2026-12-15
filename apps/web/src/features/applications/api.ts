import type { ApplicationStatus, JobApplication } from '@gapwise/shared';
import { apiFetch } from '@/lib/http';

export function getApplications(vacancyId: string) {
  return apiFetch<JobApplication[]>(`/vacancies/${vacancyId}/applications`);
}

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
