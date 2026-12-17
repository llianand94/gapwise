'use server';

import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { createApplication, deleteApplication, updateApplication } from './api';

export async function applyToVacancy(formData: FormData) {
  const vacancyId = formText(formData, 'vacancyId');
  await createApplication(vacancyId);
  invalidateApi(cacheTag.vacancy(vacancyId));
}

export async function changeApplication(formData: FormData) {
  const status = formText(formData, 'status') as ApplicationStatus;
  if (!APPLICATION_STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  const updated = await updateApplication(formText(formData, 'id'), {
    status,
    notes: formText(formData, 'notes'),
  });
  invalidateApi(cacheTag.vacancy(updated.vacancyId));
}

/** Called from the vacancy header select: changes only the status, so notes stay as they are. */
export async function changeApplicationStatus(id: string, status: ApplicationStatus) {
  if (!APPLICATION_STATUSES.includes(status)) return 'Invalid status.';
  try {
    const updated = await updateApplication(id, { status });
    invalidateApi(cacheTag.vacancy(updated.vacancyId));
  } catch {
    return 'Could not change the status.';
  }
  return null;
}

export async function removeApplication(formData: FormData) {
  await deleteApplication(formText(formData, 'id'));
  invalidateApi(cacheTag.vacancy(formText(formData, 'vacancyId')));
}
