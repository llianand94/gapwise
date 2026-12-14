import { getApplications } from '@/features/applications/api';
import { getVacancies } from '../api';
import { VacancyCard } from './vacancy-card';

export async function VacancyList() {
  const vacancies = await getVacancies();
  const applications = await Promise.all(vacancies.map((v) => getApplications(v.id)));

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-medium">Vacancies ({vacancies.length})</h2>
      {vacancies.length === 0 && <p className="text-zinc-500">No vacancies yet.</p>}
      <ul className="space-y-2">
        {vacancies.map((v, i) => (
          <VacancyCard key={v.id} vacancy={v} applications={applications[i]} />
        ))}
      </ul>
    </section>
  );
}
