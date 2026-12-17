import Link from 'next/link';
import { tabClass, tabListClass } from '@/components/ui/tab';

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
    <nav className={tabListClass}>
      {VACANCY_TABS.map(({ id, label }) => (
        <Link
          key={id}
          href={`/vacancies/${vacancyId}?tab=${id}`}
          replace
          scroll={false}
          className={tabClass(active === id)}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
