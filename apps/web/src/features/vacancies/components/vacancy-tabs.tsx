import Link from 'next/link';

export const VACANCY_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'fit', label: 'Requirements & fit' },
  { id: 'application', label: 'Application' },
] as const;

export type VacancyTab = (typeof VACANCY_TABS)[number]['id'];

export function parseTab(value: string | undefined): VacancyTab {
  return VACANCY_TABS.find((t) => t.id === value)?.id ?? 'overview';
}

/** Tabs live in the URL (?tab=), so a tab can be linked to and survives reloads. */
export function VacancyTabs({ vacancyId, active }: { vacancyId: string; active: VacancyTab }) {
  return (
    <nav className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
      {VACANCY_TABS.map(({ id, label }) => (
        <Link
          key={id}
          href={`/vacancies/${vacancyId}?tab=${id}`}
          replace
          scroll={false}
          className={`rounded-md px-4 py-1.5 text-sm font-medium ${
            active === id ? 'bg-white text-accent-text shadow-sm' : 'text-slate-600'
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
