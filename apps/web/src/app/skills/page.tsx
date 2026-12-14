import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Collapsible, PageHeader } from '@/components/ui/page';
import { SkillForm } from '@/features/skills/components/skill-form';
import { SkillList } from '@/features/skills/components/skill-list';

export const metadata: Metadata = { title: 'Skills' };

export default function SkillsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Skills"
        description="Only confirmed skills are used when a vacancy is analysed."
      />
      <Collapsible title="Add skill">
        <SkillForm />
      </Collapsible>
      <Suspense fallback={<p className="text-zinc-500">Loading...</p>}>
        <SkillList />
      </Suspense>
    </div>
  );
}
