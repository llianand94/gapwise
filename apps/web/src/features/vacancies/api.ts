import type { Vacancy } from '@gapwise/shared';
import { ApiError, apiFetch, cacheTag } from '@/lib/http';

export function getVacancies() {
  return apiFetch<Vacancy[]>('/vacancies', { tags: [cacheTag.vacancies] });
}

/** The vacancy, or null when the id is unknown or malformed. */
export async function getVacancy(id: string) {
  try {
    return await apiFetch<Vacancy>(`/vacancies/${id}`, { tags: [cacheTag.vacancy(id)] });
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
}

export function createVacancy(input: {
  title: string;
  company: string;
  description: string;
  url?: string;
}) {
  return apiFetch<Vacancy>('/vacancies', { method: 'POST', body: input });
}

export function deleteVacancy(id: string) {
  return apiFetch<void>(`/vacancies/${id}`, { method: 'DELETE' });
}
