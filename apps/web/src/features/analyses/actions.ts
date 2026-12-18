'use server';

import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { deleteAnalysis } from './api';

export async function removeAnalysis(formData: FormData) {
  await deleteAnalysis(formText(formData, 'id'));
  invalidateApi(cacheTag.vacancy(formText(formData, 'vacancyId')));
}
