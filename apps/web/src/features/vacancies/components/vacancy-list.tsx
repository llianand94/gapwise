import { getApplications } from '@/features/applications/api';
import { getVacancies } from '../api';
import { VacancyCard } from './vacancy-card';

export async function VacancyList() {
  const vacancies = await getVacancies();
  const applications = await Promise.all(vacancies.map((v) => getApplications(v.id)));

  if (vacancies.length === 0) return <p className="text-zinc-500">No vacancies yet.</p>;

  return (
    <ul className="space-y-2">
      {vacancies.map((v, i) => (
        <VacancyCard key={v.id} vacancy={v} applications={applications[i]} />
      ))}
    </ul>
  );
}
