import type { Analysis } from '@gapwise/shared';
import { cache } from 'react';
import { apiFetch, cacheTag } from '@/lib/http';

/** Newest first. */
/** Cached per request: several sections of one page ask for the same list. */
export const getAnalyses = cache((vacancyId: string) =>
  apiFetch<Analysis[]>(`/vacancies/${vacancyId}/analyses`, { tags: [cacheTag.vacancy(vacancyId)] }),
);

export function createAnalysis(vacancyId: string) {
  return apiFetch<Analysis>(`/vacancies/${vacancyId}/analyses`, { method: 'POST' });
}

export function deleteAnalysis(id: string) {
  return apiFetch<void>(`/analyses/${id}`, { method: 'DELETE' });
}
