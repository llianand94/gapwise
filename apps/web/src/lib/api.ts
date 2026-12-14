import type { Vacancy } from '@gapwise/shared';

const API_URL = process.env.API_URL ?? 'http://localhost:3000';

export async function getVacancies(): Promise<Vacancy[]> {
  const res = await fetch(`${API_URL}/vacancies`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function createVacancy(input: {
  title: string;
  company: string;
  description: string;
  url?: string;
}): Promise<void> {
  const res = await fetch(`${API_URL}/vacancies`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`API error: ${res.status} ${await res.text()}`);
}
