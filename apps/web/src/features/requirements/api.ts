import type { VacancyRequirement } from '@gapwise/shared';
import { apiFetch } from '@/lib/http';

export function getRequirements(vacancyId: string) {
  return apiFetch<VacancyRequirement[]>(`/vacancies/${vacancyId}/requirements`);
}

export function addRequirements(vacancyId: string, names: string[]) {
  return apiFetch<VacancyRequirement[]>(`/vacancies/${vacancyId}/requirements`, {
    method: 'POST',
    body: { names },
  });
}

export function deleteRequirement(id: string) {
  return apiFetch<void>(`/requirements/${id}`, { method: 'DELETE' });
}
