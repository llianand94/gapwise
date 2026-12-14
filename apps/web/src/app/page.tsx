import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Collapsible, PageHeader } from '@/components/ui/page';
import { VacancyForm } from '@/features/vacancies/components/vacancy-form';
import { VacancyList } from '@/features/vacancies/components/vacancy-list';

export const metadata: Metadata = { title: 'Vacancies · Gapwise' };

export default function VacanciesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Vacancies" description="Saved postings and the applications you sent." />
      <Collapsible title="Add vacancy">
        <VacancyForm />
      </Collapsible>
      <Suspense fallback={<p className="text-zinc-500">Loading...</p>}>
        <VacancyList />
      </Suspense>
    </div>
  );
}
