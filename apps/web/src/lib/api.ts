import type { ApplicationStatus, JobApplication, Vacancy } from '@gapwise/shared';

const API_URL = process.env.API_URL ?? 'http://localhost:3000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: 'no-store', ...init });
  if (!res.ok) throw new Error(`API error: ${res.status} ${await res.text()}`);
  // DELETE returns an empty body
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

function json(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  };
}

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

export function getApplications(vacancyId: string) {
  return request<JobApplication[]>(`/vacancies/${vacancyId}/applications`);
}

export function createApplication(
  vacancyId: string,
  input: { status?: ApplicationStatus; notes?: string } = {},
) {
  return request<JobApplication>(`/vacancies/${vacancyId}/applications`, json('POST', input));
}

export function updateApplication(
  id: string,
  input: { status?: ApplicationStatus; notes?: string },
) {
  return request<JobApplication>(`/applications/${id}`, json('PATCH', input));
}

export function deleteApplication(id: string) {
  return request<void>(`/applications/${id}`, { method: 'DELETE' });
}
