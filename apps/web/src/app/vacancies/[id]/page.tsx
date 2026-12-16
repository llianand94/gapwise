import { Suspense } from 'react';
import { VacancyDetails } from '@/features/vacancies/components/vacancy-details';

export default function VacancyPage({ params, searchParams }: PageProps<'/vacancies/[id]'>) {
  return (
    <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
      <Vacancy params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Vacancy({
  params,
  searchParams,
}: Pick<PageProps<'/vacancies/[id]'>, 'params' | 'searchParams'>) {
  const { id } = await params;
  const { tab } = await searchParams;
  return <VacancyDetails id={id} tab={typeof tab === 'string' ? tab : undefined} />;
}
