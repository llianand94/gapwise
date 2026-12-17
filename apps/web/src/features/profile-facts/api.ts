import type { ProfileFact, ProfileFactKind } from '@gapwise/shared';
import { apiFetch } from '@/lib/http';

type FactInput = {
  kind?: ProfileFactKind;
  title?: string;
  details?: string;
  confirmed?: boolean;
};

export function getProfileFacts() {
  return apiFetch<ProfileFact[]>('/profile-facts', { cached: true });
}

export function createProfileFact(input: FactInput & { kind: ProfileFactKind; title: string }) {
  return apiFetch<ProfileFact>('/profile-facts', { method: 'POST', body: input });
}

export function updateProfileFact(id: string, input: FactInput) {
  return apiFetch<ProfileFact>(`/profile-facts/${id}`, { method: 'PATCH', body: input });
}

export function deleteProfileFact(id: string) {
  return apiFetch<void>(`/profile-facts/${id}`, { method: 'DELETE' });
}
