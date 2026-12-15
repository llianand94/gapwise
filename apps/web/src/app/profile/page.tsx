import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SkillList } from '@/features/skills/components/skill-list';

export const metadata: Metadata = { title: 'Profile' };

export default function SkillsPage() {
  return (
    <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
      <SkillList />
    </Suspense>
  );
}
