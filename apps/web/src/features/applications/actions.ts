'use server';

import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { revalidatePath } from 'next/cache';
import { formText } from '@/lib/http';
import { createApplication, deleteApplication, updateApplication } from './api';

/** Applications show up on the list (status badge) and on the vacancy page. */
function revalidateVacancyPages() {
  revalidatePath('/');
  revalidatePath('/vacancies/[id]', 'page');
}

export async function applyToVacancy(formData: FormData) {
  await createApplication(formText(formData, 'vacancyId'));
  revalidateVacancyPages();
}

export async function changeApplication(formData: FormData) {
  const status = formText(formData, 'status') as ApplicationStatus;
  if (!APPLICATION_STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  await updateApplication(formText(formData, 'id'), {
    status,
    notes: formText(formData, 'notes'),
  });
  revalidateVacancyPages();
}

/** Called from the vacancy header select: changes only the status, so notes stay as they are. */
export async function changeApplicationStatus(id: string, status: ApplicationStatus) {
  if (!APPLICATION_STATUSES.includes(status)) return 'Invalid status.';
  try {
    await updateApplication(id, { status });
  } catch {
    return 'Could not change the status.';
  }
  revalidateVacancyPages();
  return null;
}

export async function removeApplication(formData: FormData) {
  await deleteApplication(formText(formData, 'id'));
  revalidateVacancyPages();
}
