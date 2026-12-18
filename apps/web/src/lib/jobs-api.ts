import type { Job, JobKind } from '@gapwise/shared';
import { apiFetch } from './http';

export function enqueueJob(vacancyId: string, kind: JobKind) {
  return apiFetch<Pick<Job, 'id' | 'status'>>(`/vacancies/${vacancyId}/jobs`, {
    method: 'POST',
    body: { kind },
  });
}

export function getJob(id: string) {
  return apiFetch<Job>(`/jobs/${id}`);
}
