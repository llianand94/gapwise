import { Suspense } from 'react';
import { SkillForm } from '@/features/skills/components/skill-form';
import { SkillList } from '@/features/skills/components/skill-list';
import { VacancyForm } from '@/features/vacancies/components/vacancy-form';
import { VacancyList } from '@/features/vacancies/components/vacancy-list';

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-8">
      <h1 className="text-2xl font-semibold">Gapwise</h1>

      <SkillForm />
      <Suspense fallback={<p className="text-zinc-500">Loading skills...</p>}>
        <SkillList />
      </Suspense>

      <VacancyForm />
      <Suspense fallback={<p className="text-zinc-500">Loading vacancies...</p>}>
        <VacancyList />
      </Suspense>
    </main>
  );
}
