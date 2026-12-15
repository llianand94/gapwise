'use server';

import { PROFILE_FACT_KINDS, type ProfileFactKind } from '@gapwise/shared';
import { revalidatePath } from 'next/cache';
import { formText } from '@/lib/http';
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
  revalidatePath('/profile', 'layout');
}

export async function changeProfileFact(formData: FormData) {
  await updateProfileFact(formText(formData, 'id'), fields(formData));
  revalidatePath('/profile', 'layout');
}

export async function confirmProfileFact(formData: FormData) {
  await updateProfileFact(formText(formData, 'id'), { confirmed: true });
  revalidatePath('/profile', 'layout');
}

export async function removeProfileFact(formData: FormData) {
  await deleteProfileFact(formText(formData, 'id'));
  revalidatePath('/profile', 'layout');
}
