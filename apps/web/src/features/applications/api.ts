import type { ApplicationStatus, JobApplication } from '@gapwise/shared';
import { json, request } from '@/lib/http';

export function getApplications(vacancyId: string) {
  return request<JobApplication[]>(`/vacancies/${vacancyId}/applications`);
}

export function createApplication(
  vacancyId: string,
  input: { status?: ApplicationStatus; notes?: string } = {},
) {
  return request<JobApplication>(`/vacancies/${vacancyId}/applications`, json('POST', input));
}

export function updateApplication(
  id: string,
  input: { status?: ApplicationStatus; notes?: string },
) {
  return request<JobApplication>(`/applications/${id}`, json('PATCH', input));
}

export function deleteApplication(id: string) {
  return request<void>(`/applications/${id}`, { method: 'DELETE' });
}
