import type { Vacancy } from '@gapwise/shared';
import { ApiError, json, request } from '@/lib/http';

export function getVacancies() {
  return request<Vacancy[]>('/vacancies');
}

/** The vacancy, or null when the id is unknown or malformed. */
export async function getVacancy(id: string) {
  try {
    return await request<Vacancy>(`/vacancies/${id}`);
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
  return request<Vacancy>('/vacancies', json('POST', input));
}
