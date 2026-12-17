'use server';

import { revalidatePath } from 'next/cache';
import { ApiError, formText } from '@/lib/http';
import { createCoverLetter, deleteCoverLetter } from './api';

// Called from a client component, not a form: returns an error message or null.
export async function runCoverLetterAction(vacancyId: string) {
  try {
    await createCoverLetter(vacancyId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) {
      return 'Run the fit analysis first.';
    }
    if (error instanceof ApiError && error.status === 503) {
      return 'No AI provider is configured.';
    }
    return 'Could not draft the letter, try again.';
  }
  revalidatePath('/vacancies/[id]', 'page');
  return null;
}

export async function removeCoverLetter(formData: FormData) {
  await deleteCoverLetter(formText(formData, 'id'));
  revalidatePath('/vacancies/[id]', 'page');
}
