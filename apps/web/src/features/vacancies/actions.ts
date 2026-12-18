'use server';

import { redirect } from 'next/navigation';
import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { createVacancy, deleteVacancy } from './api';

export async function addVacancy(formData: FormData) {
  const url = formText(formData, 'url');
  const vacancy = await createVacancy({
    title: formText(formData, 'title'),
    company: formText(formData, 'company'),
    description: formText(formData, 'description'),
    ...(url ? { url } : {}),
  });
  invalidateApi(cacheTag.vacancies);
  // straight to the new vacancy: the next step is extracting its requirements
  redirect(`/vacancies/${vacancy.id}`);
}

/** Deletes the vacancy (the client then leaves its page); the API cascades to its requirements, analyses, letters and applications. */
export async function removeVacancy(formData: FormData) {
  const id = formText(formData, 'id');
  await deleteVacancy(id);
  invalidateApi(cacheTag.vacancies, cacheTag.vacancy(id));
}
