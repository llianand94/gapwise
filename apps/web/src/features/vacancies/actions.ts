'use server';

import { revalidatePath } from 'next/cache';
import { formText } from '@/lib/http';
import { createVacancy } from './api';

export async function addVacancy(formData: FormData) {
  const url = formText(formData, 'url');
  await createVacancy({
    title: formText(formData, 'title'),
    company: formText(formData, 'company'),
    description: formText(formData, 'description'),
    ...(url ? { url } : {}),
  });
  revalidatePath('/');
}
