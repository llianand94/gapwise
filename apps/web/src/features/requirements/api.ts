import type { RequirementSuggestion, VacancyRequirement } from '@gapwise/shared';
import { cache } from 'react';
import { apiFetch, cacheTag } from '@/lib/http';

/** Cached per request: several sections of one page ask for the same list. */
export const getRequirements = cache((vacancyId: string) =>
  apiFetch<VacancyRequirement[]>(`/vacancies/${vacancyId}/requirements`, {
    tags: [cacheTag.vacancy(vacancyId), cacheTag.profile],
  }),
);

export function addRequirements(vacancyId: string, names: string[]) {
  return apiFetch<VacancyRequirement[]>(`/vacancies/${vacancyId}/requirements`, {
    method: 'POST',
    body: { names },
  });
}

export function deleteRequirement(id: string) {
  return apiFetch<void>(`/requirements/${id}`, { method: 'DELETE' });
}

export function suggestRequirements(vacancyId: string) {
  return apiFetch<RequirementSuggestion>(`/vacancies/${vacancyId}/requirements/extract`, {
    method: 'POST',
  });
}
