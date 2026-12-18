import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page';
import { HowItWorks, LinkedHowItWorks } from '@/features/vacancies/components/how-it-works';
import { VacancyList } from '@/features/vacancies/components/vacancy-list';

export const metadata: Metadata = { title: 'Vacancies · Gapwise' };

export default function VacanciesPage() {
  return (
    <div className="space-y-6">
      <Suspense fallback={<HowItWorks vacancyId={null} />}>
        <LinkedHowItWorks />
      </Suspense>
      <PageHeader title="Vacancies" description="Saved postings and the applications you sent.">
        <ButtonLink href="/vacancies/new" variant="primary">
          Add vacancy
        </ButtonLink>
      </PageHeader>
      <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
        <VacancyList />
      </Suspense>
    </div>
  );
}
