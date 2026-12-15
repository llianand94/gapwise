import type { VacancyRequirement } from '@gapwise/shared';
import { json, request } from '@/lib/http';

export function getRequirements(vacancyId: string) {
  return request<VacancyRequirement[]>(`/vacancies/${vacancyId}/requirements`);
}

export function addRequirements(vacancyId: string, names: string[]) {
  return request<VacancyRequirement[]>(
    `/vacancies/${vacancyId}/requirements`,
    json('POST', { names }),
  );
}

export function deleteRequirement(id: string) {
  return request<void>(`/requirements/${id}`, { method: 'DELETE' });
}
