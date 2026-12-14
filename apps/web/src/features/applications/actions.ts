'use server';

import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { revalidatePath } from 'next/cache';
import { formText } from '@/lib/http';
import { createApplication, deleteApplication, updateApplication } from './api';

export async function applyToVacancy(formData: FormData) {
  await createApplication(formText(formData, 'vacancyId'));
  revalidatePath('/');
}

export async function changeApplication(formData: FormData) {
  const status = formText(formData, 'status') as ApplicationStatus;
  if (!APPLICATION_STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  await updateApplication(formText(formData, 'id'), {
    status,
    notes: formText(formData, 'notes'),
  });
  revalidatePath('/');
}

export async function removeApplication(formData: FormData) {
  await deleteApplication(formText(formData, 'id'));
  revalidatePath('/');
}
