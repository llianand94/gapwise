import type { CoverLetter } from '@gapwise/shared';
import { cache } from 'react';
import { apiFetch, cacheTag } from '@/lib/http';

/** Newest first. */
/** Cached per request: several sections of one page ask for the same list. */
export const getCoverLetters = cache((vacancyId: string) =>
  apiFetch<CoverLetter[]>(`/vacancies/${vacancyId}/cover-letters`, {
    tags: [cacheTag.vacancy(vacancyId)],
  }),
);

export function createCoverLetter(vacancyId: string) {
  return apiFetch<CoverLetter>(`/vacancies/${vacancyId}/cover-letters`, { method: 'POST' });
}

export function deleteCoverLetter(id: string) {
  return apiFetch<void>(`/cover-letters/${id}`, { method: 'DELETE' });
}
