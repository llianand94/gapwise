'use server';

import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { deleteCoverLetter } from './api';

export async function removeCoverLetter(formData: FormData) {
  await deleteCoverLetter(formText(formData, 'id'));
  invalidateApi(cacheTag.vacancy(formText(formData, 'vacancyId')));
}
