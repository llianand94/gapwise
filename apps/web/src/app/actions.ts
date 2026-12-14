'use server';

import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { revalidatePath } from 'next/cache';
import { createApplication, createVacancy, deleteApplication, updateApplication } from '@/lib/api';

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? '').trim();
}

export async function addVacancy(formData: FormData) {
  const url = text(formData, 'url');
  await createVacancy({
    title: text(formData, 'title'),
    company: text(formData, 'company'),
    description: text(formData, 'description'),
    ...(url ? { url } : {}),
  });
  revalidatePath('/');
}

export async function applyToVacancy(formData: FormData) {
  await createApplication(text(formData, 'vacancyId'));
  revalidatePath('/');
}

export async function changeApplication(formData: FormData) {
  const status = text(formData, 'status') as ApplicationStatus;
  if (!APPLICATION_STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  await updateApplication(text(formData, 'id'), { status, notes: text(formData, 'notes') });
  revalidatePath('/');
}

export async function removeApplication(formData: FormData) {
  await deleteApplication(text(formData, 'id'));
  revalidatePath('/');
}
