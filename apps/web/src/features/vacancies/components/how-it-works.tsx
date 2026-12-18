import Link from 'next/link';
import { getVacancies } from '../api';

const steps = [
  { label: 'Paste a vacancy', href: () => '/vacancies/new', needsVacancy: false },
  {
    label: 'Get requirements',
    href: (id: string) => `/vacancies/${id}?tab=fit#requirements`,
    needsVacancy: true,
  },
  {
    label: 'See the fit',
    href: (id: string) => `/vacancies/${id}?tab=fit#analysis`,
    needsVacancy: true,
  },
  {
    label: 'Draft a letter',
    href: (id: string) => `/vacancies/${id}?tab=fit#cover-letters`,
    needsVacancy: true,
  },
  {
    label: 'Track it',
    href: (id: string) => `/vacancies/${id}?tab=application`,
    needsVacancy: true,
  },
];

const pill = 'rounded-full border px-3 py-1';

/**
 * What the app does in one line and a chain of five short steps. The steps are links: the first
 * opens the add form, the others open the newest vacancy at the matching section (none without one).
 */
export function HowItWorks({ vacancyId }: { vacancyId: string | null }) {
  return (
    <section
      aria-label="How Gapwise works"
      className="space-y-3 rounded-lg border border-accent-ring bg-accent-soft px-5 py-4"
    >
      <p className="font-medium text-accent-text">
        Check how a vacancy fits you, based only on what you confirmed.
      </p>
      <ol className="flex flex-wrap items-center gap-y-2 text-sm">
        {steps.map((step, i) => (
          <li key={step.label} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="mx-2 text-accent">
                →
              </span>
            )}
            {step.needsVacancy && !vacancyId ? (
              <span
                title="Add a vacancy first"
                className={`${pill} border-slate-200 bg-white/60 text-slate-400`}
              >
                {step.label}
              </span>
            ) : (
              <Link
                href={step.href(vacancyId ?? '')}
                className={`${pill} border-accent-ring bg-white text-slate-700 hover:border-accent hover:text-accent-text`}
              >
                {step.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Streams in with the newest vacancy (the API lists newest first) once the list has loaded. */
export async function LinkedHowItWorks() {
  const vacancies = await getVacancies();
  return <HowItWorks vacancyId={vacancies[0]?.id ?? null} />;
}
