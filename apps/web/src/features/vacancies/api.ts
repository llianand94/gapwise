import type { Vacancy } from '@gapwise/shared';
import { json, request } from '@/lib/http';

export function getVacancies() {
  return request<Vacancy[]>('/vacancies');
}

export function createVacancy(input: {
  title: string;
  company: string;
  description: string;
  url?: string;
}) {
  return request<Vacancy>('/vacancies', json('POST', input));
}
