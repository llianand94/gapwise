import { Suspense } from 'react';
import { VacancyDetails } from '@/features/vacancies/components/vacancy-details';

export default function VacancyPage({ params }: PageProps<'/vacancies/[id]'>) {
  return (
    <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
      <Vacancy params={params} />
    </Suspense>
  );
}

async function Vacancy({ params }: Pick<PageProps<'/vacancies/[id]'>, 'params'>) {
  const { id } = await params;
  return <VacancyDetails id={id} />;
}
