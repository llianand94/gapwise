import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Collapsible, PageHeader } from '@/components/ui/page';
import { SkillForm } from '@/features/skills/components/skill-form';
import { SkillList } from '@/features/skills/components/skill-list';

export const metadata: Metadata = { title: 'Profile' };

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Only confirmed facts are used when a vacancy is analysed."
      />
      <section className="space-y-3">
        <h2 className="text-lg font-medium">Skills</h2>
        <Collapsible title="Add skill">
          <SkillForm />
        </Collapsible>
        <Suspense fallback={<p className="text-zinc-500">Loading...</p>}>
          <SkillList />
        </Suspense>
      </section>
    </div>
  );
}
