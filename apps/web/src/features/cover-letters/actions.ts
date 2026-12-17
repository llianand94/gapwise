'use server';

import { invalidateApi } from '@/lib/cache';
import { ApiError, cacheTag, formText } from '@/lib/http';
import { createCoverLetter, deleteCoverLetter } from './api';

// Called from a client component, not a form: returns an error message or null.
export async function runCoverLetterAction(vacancyId: string) {
  try {
    await createCoverLetter(vacancyId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) {
      return 'Run the fit analysis first.';
    }
    if (error instanceof ApiError && error.status === 429) {
      return 'The AI limit is used up for now, try again in a few minutes or tomorrow.';
    }
    if (error instanceof ApiError && error.status === 503) {
      return 'No AI provider is configured.';
    }
    return 'Could not draft the letter, try again.';
  }
  invalidateApi(cacheTag.vacancy(vacancyId));
  return null;
}

export async function removeCoverLetter(formData: FormData) {
  await deleteCoverLetter(formText(formData, 'id'));
  invalidateApi(cacheTag.vacancy(formText(formData, 'vacancyId')));
}
