'use server';

import { revalidatePath } from 'next/cache';
import { formText } from '@/lib/http';
import { addRequirements, deleteRequirement, suggestRequirements } from './api';

export async function addRequirementsAction(formData: FormData) {
  // "TypeScript, NestJS, PostgreSQL" or one per line
  const names = formText(formData, 'names')
    .split(/[,\n]/)
    .map((name) => name.trim())
    .filter(Boolean);
  if (names.length === 0) return;

  await addRequirements(formText(formData, 'vacancyId'), names);
  revalidatePath('/vacancies/[id]', 'page');
}

export async function removeRequirement(formData: FormData) {
  await deleteRequirement(formText(formData, 'id'));
  revalidatePath('/vacancies/[id]', 'page');
}

// Called from a client component, not a form: returns the suggestion or an error message.
export async function suggestRequirementsAction(vacancyId: string) {
  try {
    return { suggestion: await suggestRequirements(vacancyId), error: null };
  } catch {
    return { suggestion: null, error: 'Could not get suggestions, add requirements manually.' };
  }
}
