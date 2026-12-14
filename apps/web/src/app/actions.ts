'use server';

import { revalidatePath } from 'next/cache';
import { createVacancy } from '@/lib/api';

export async function addVacancy(formData: FormData) {
  const url = String(formData.get('url') ?? '').trim();
  await createVacancy({
    title: String(formData.get('title') ?? '').trim(),
    company: String(formData.get('company') ?? '').trim(),
    description: String(formData.get('description') ?? '').trim(),
    ...(url ? { url } : {}),
  });
  revalidatePath('/');
}
