import type { Skill, SkillLevel } from '@gapwise/shared';
import { json, request } from '@/lib/http';

type SkillInput = {
  name?: string;
  years?: number;
  level?: SkillLevel;
  confirmed?: boolean;
};

export function getSkills() {
  return request<Skill[]>('/skills');
}

export function createSkill(input: SkillInput & { name: string }) {
  return request<Skill>('/skills', json('POST', input));
}

export function updateSkill(id: string, input: SkillInput) {
  return request<Skill>(`/skills/${id}`, json('PATCH', input));
}

export function deleteSkill(id: string) {
  return request<void>(`/skills/${id}`, { method: 'DELETE' });
}
