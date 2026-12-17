'use server';

import { invalidateApi } from '@/lib/cache';
import { ApiError, cacheTag, formText } from '@/lib/http';
import { createAnalysis, deleteAnalysis } from './api';

// Called from a client component, not a form: returns an error message or null.
export async function runAnalysisAction(vacancyId: string) {
  try {
    await createAnalysis(vacancyId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) {
      return 'Add requirements to the vacancy first.';
    }
    return 'Could not run the analysis, try again.';
  }
  invalidateApi(cacheTag.vacancy(vacancyId));
  return null;
}

export async function removeAnalysis(formData: FormData) {
  await deleteAnalysis(formText(formData, 'id'));
  invalidateApi(cacheTag.vacancy(formText(formData, 'vacancyId')));
}
