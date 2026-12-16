'use server';

import { revalidatePath } from 'next/cache';
import { ApiError, formText } from '@/lib/http';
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
  revalidatePath('/vacancies/[id]', 'page');
  return null;
}

export async function removeAnalysis(formData: FormData) {
  await deleteAnalysis(formText(formData, 'id'));
  revalidatePath('/vacancies/[id]', 'page');
}
