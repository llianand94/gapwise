'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { formText } from '@/lib/http';
import { createVacancy } from './api';

export async function addVacancy(formData: FormData) {
  const url = formText(formData, 'url');
  const vacancy = await createVacancy({
    title: formText(formData, 'title'),
    company: formText(formData, 'company'),
    description: formText(formData, 'description'),
    ...(url ? { url } : {}),
  });
  revalidatePath('/');
  // straight to the new vacancy: the next step is extracting its requirements
  redirect(`/vacancies/${vacancy.id}`);
}
