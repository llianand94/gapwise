import type { Analysis } from '@gapwise/shared';
import { apiFetch } from '@/lib/http';

/** Newest first. */
export function getAnalyses(vacancyId: string) {
  return apiFetch<Analysis[]>(`/vacancies/${vacancyId}/analyses`);
}

export function createAnalysis(vacancyId: string) {
  return apiFetch<Analysis>(`/vacancies/${vacancyId}/analyses`, { method: 'POST' });
}

export function deleteAnalysis(id: string) {
  return apiFetch<void>(`/analyses/${id}`, { method: 'DELETE' });
}
