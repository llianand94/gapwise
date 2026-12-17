import type { CoverLetter } from '@gapwise/shared';
import { apiFetch } from '@/lib/http';

/** Newest first. */
export function getCoverLetters(vacancyId: string) {
  return apiFetch<CoverLetter[]>(`/vacancies/${vacancyId}/cover-letters`);
}

export function createCoverLetter(vacancyId: string) {
  return apiFetch<CoverLetter>(`/vacancies/${vacancyId}/cover-letters`, { method: 'POST' });
}

export function deleteCoverLetter(id: string) {
  return apiFetch<void>(`/cover-letters/${id}`, { method: 'DELETE' });
}
