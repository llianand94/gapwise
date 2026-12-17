import type { Skill, SkillLevel } from '@gapwise/shared';
import { apiFetch, cacheTag } from '@/lib/http';

type SkillInput = {
  name?: string;
  years?: number;
  level?: SkillLevel;
  confirmed?: boolean;
};

export function getSkills() {
  return apiFetch<Skill[]>('/skills', { tags: [cacheTag.profile] });
}

export function createSkill(input: SkillInput & { name: string }) {
  return apiFetch<Skill>('/skills', { method: 'POST', body: input });
}

export function updateSkill(id: string, input: SkillInput) {
  return apiFetch<Skill>(`/skills/${id}`, { method: 'PATCH', body: input });
}

export function deleteSkill(id: string) {
  return apiFetch<void>(`/skills/${id}`, { method: 'DELETE' });
}
