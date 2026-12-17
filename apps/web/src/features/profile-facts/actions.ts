'use server';

import { PROFILE_FACT_KINDS, type ProfileFactKind } from '@gapwise/shared';
import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { createProfileFact, deleteProfileFact, updateProfileFact } from './api';

function fields(formData: FormData) {
  const kind = formText(formData, 'kind') as ProfileFactKind;
  if (!PROFILE_FACT_KINDS.includes(kind)) throw new Error(`Invalid kind: ${kind}`);

  return {
    kind,
    title: formText(formData, 'title'),
    details: formText(formData, 'details'),
    confirmed: formData.get('confirmed') === 'on',
  };
}

export async function addProfileFact(formData: FormData) {
  await createProfileFact(fields(formData));
  invalidateApi(cacheTag.profile);
}

export async function changeProfileFact(formData: FormData) {
  await updateProfileFact(formText(formData, 'id'), fields(formData));
  invalidateApi(cacheTag.profile);
}

export async function confirmProfileFact(formData: FormData) {
  await updateProfileFact(formText(formData, 'id'), { confirmed: true });
  invalidateApi(cacheTag.profile);
}

export async function removeProfileFact(formData: FormData) {
  await deleteProfileFact(formText(formData, 'id'));
  invalidateApi(cacheTag.profile);
}
