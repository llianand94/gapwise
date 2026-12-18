'use server';

import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { addRequirements, deleteRequirement } from './api';

export async function addRequirementsAction(formData: FormData) {
  // "TypeScript, NestJS, PostgreSQL" or one per line
  const names = formText(formData, 'names')
    .split(/[,\n]/)
    .map((name) => name.trim())
    .filter(Boolean);
  if (names.length === 0) return;

  const vacancyId = formText(formData, 'vacancyId');
  await addRequirements(vacancyId, names);
  invalidateApi(cacheTag.vacancy(vacancyId));
}

export async function removeRequirement(formData: FormData) {
  await deleteRequirement(formText(formData, 'id'));
  invalidateApi(cacheTag.vacancy(formText(formData, 'vacancyId')));
}
