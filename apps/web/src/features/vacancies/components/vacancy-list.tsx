import { ButtonLink } from '@/components/ui/button';
import { getApplications } from '@/features/applications/api';
import { getVacancies } from '../api';
import { VacancyCard } from './vacancy-card';

export async function VacancyList() {
  const vacancies = await getVacancies();
  const applications = await Promise.all(vacancies.map((v) => getApplications(v.id)));

  if (vacancies.length === 0) {
    return (
      <div className="space-y-3 rounded-lg border border-dashed border-slate-300 p-8 text-center">
        <p className="text-slate-500">No vacancies yet. Paste the first posting to start.</p>
        <ButtonLink href="/vacancies/new" variant="primary">
          Add vacancy
        </ButtonLink>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {vacancies.map((v, i) => (
        <VacancyCard key={v.id} vacancy={v} applications={applications[i]} />
      ))}
    </ul>
  );
}
