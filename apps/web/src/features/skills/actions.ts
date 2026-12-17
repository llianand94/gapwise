'use server';

import { SKILL_LEVELS, type SkillLevel } from '@gapwise/shared';
import { invalidateApi } from '@/lib/cache';
import { cacheTag, formText } from '@/lib/http';
import { createSkill, deleteSkill, updateSkill } from './api';

/** Empty form fields become undefined, so the API keeps its defaults. */
function optionalFields(formData: FormData) {
  const years = formText(formData, 'years');
  const level = formText(formData, 'level') as SkillLevel;
  if (level && !SKILL_LEVELS.includes(level)) throw new Error(`Invalid level: ${level}`);

  return {
    ...(years ? { years: Number(years) } : {}),
    ...(level ? { level } : {}),
    confirmed: formData.get('confirmed') === 'on',
  };
}

export async function addSkill(formData: FormData) {
  await createSkill({ name: formText(formData, 'name'), ...optionalFields(formData) });
  invalidateApi(cacheTag.profile);
}

export async function changeSkill(formData: FormData) {
  await updateSkill(formText(formData, 'id'), {
    name: formText(formData, 'name'),
    ...optionalFields(formData),
  });
  invalidateApi(cacheTag.profile);
}

export async function confirmSkill(formData: FormData) {
  await updateSkill(formText(formData, 'id'), { confirmed: true });
  invalidateApi(cacheTag.profile);
}

export async function removeSkill(formData: FormData) {
  await deleteSkill(formText(formData, 'id'));
  invalidateApi(cacheTag.profile);
}
