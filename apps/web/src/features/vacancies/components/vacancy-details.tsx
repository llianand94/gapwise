import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/page';
import { getVacancy } from '../api';
import { Section } from './section';
import { VacancyDelete } from './vacancy-delete';
import { VacancyTabs, parseTab } from './vacancy-tabs';
import {
  AnalysisPanel,
  ApplicationPanel,
  CoverageLine,
  CoverLetterPanel,
  HeaderBadges,
  RequirementsPanel,
} from './vacancy-panels';

/** The vacancy itself loads first (an unknown id is a 404); every other part loads on its own. */
export async function VacancyDetails({ id, tab }: { id: string; tab?: string }) {
  const active = parseTab(tab);
  const vacancy = await getVacancy(id);
  if (!vacancy) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ButtonLink href="/">← All vacancies</ButtonLink>
        <VacancyDelete id={vacancy.id} />
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-semibold">{vacancy.title}</h1>
          <Section title="status" fallback={null}>
            <HeaderBadges vacancyId={vacancy.id} />
          </Section>
        </div>
        <p className="text-slate-500">
          {vacancy.company}
          {vacancy.url && (
            <>
              {' · '}
              <a href={vacancy.url} target="_blank" rel="noopener noreferrer" className="underline">
                Original posting
              </a>
            </>
          )}
        </p>
        <Section title="coverage" fallback={null}>
          <CoverageLine vacancyId={vacancy.id} />
        </Section>
      </div>

      <VacancyTabs vacancyId={vacancy.id} active={active} />

      {active === 'overview' && (
        <Card>
          <h2 className="mb-3 text-lg font-medium">Description</h2>
          <p className="whitespace-pre-wrap text-sm leading-6">{vacancy.description}</p>
        </Card>
      )}

      {active === 'fit' && (
        <>
          {/* the anchors sit outside the Suspense boundaries so a #hash link finds them at once */}
          <div id="requirements" className="scroll-mt-4">
            <Section title="requirements">
              <RequirementsPanel vacancyId={vacancy.id} />
            </Section>
          </div>
          <div id="analysis" className="scroll-mt-4">
            <Section title="the fit analysis">
              <AnalysisPanel vacancyId={vacancy.id} />
            </Section>
          </div>
          <div id="cover-letters" className="scroll-mt-4">
            <Section title="cover letters">
              <CoverLetterPanel vacancyId={vacancy.id} />
            </Section>
          </div>
        </>
      )}

      {active === 'application' && (
        <Section title="the application">
          <ApplicationPanel vacancyId={vacancy.id} />
        </Section>
      )}
    </div>
  );
}
