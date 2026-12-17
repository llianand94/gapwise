import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/page';
import { getAnalyses } from '@/features/analyses/api';
import { getCoverLetters } from '@/features/cover-letters/api';
import { CoverLetterSection } from '@/features/cover-letters/components/cover-letter-section';
import { AnalysisSection } from '@/features/analyses/components/analysis-section';
import { getApplications } from '@/features/applications/api';
import { ApplicationList } from '@/features/applications/components/application-list';
import { StatusBadge } from '@/features/applications/components/status-badge';
import { ApplyButton } from '@/features/applications/components/apply-button';
import { getRequirements } from '@/features/requirements/api';
import { RequirementForm } from '@/features/requirements/components/requirement-form';
import { RequirementSuggest } from '@/features/requirements/components/requirement-suggest';
import { RequirementList } from '@/features/requirements/components/requirement-list';
import { VerdictBadge } from '@/features/analyses/components/verdict-badge';
import { getVacancy } from '../api';
import { VacancyTabs, parseTab } from './vacancy-tabs';

export async function VacancyDetails({ id, tab }: { id: string; tab?: string }) {
  const active = parseTab(tab);
  const vacancy = await getVacancy(id);
  if (!vacancy) notFound();
  const [applications, requirements, analyses, letters] = await Promise.all([
    getApplications(id),
    getRequirements(id),
    getAnalyses(id),
    getCoverLetters(id),
  ]);

  const matched = requirements.filter((r) => r.matched).length;

  return (
    <div className="space-y-6">
      <ButtonLink href="/">← All vacancies</ButtonLink>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-semibold">{vacancy.title}</h1>
          <StatusBadge status={applications[0]?.status ?? null} />
          {analyses[0] && <VerdictBadge verdict={analyses[0].verdict} />}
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
        {requirements.length > 0 && (
          <p className="text-sm text-slate-600">
            You cover <span className="font-medium">{matched}</span> of {requirements.length}{' '}
            requirements
          </p>
        )}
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
          <Card className="space-y-3">
            <h2 className="text-lg font-medium">Requirements</h2>
            <RequirementList requirements={requirements} />
            <RequirementForm vacancyId={vacancy.id} />
            <RequirementSuggest vacancyId={vacancy.id} />
          </Card>

          <AnalysisSection
            vacancyId={vacancy.id}
            analyses={analyses}
            requirementNames={requirements.map((r) => r.name)}
          />

          <CoverLetterSection
            vacancyId={vacancy.id}
            letters={letters}
            hasAnalysis={analyses.length > 0}
            latestAnalysisAt={analyses[0]?.createdAt ?? null}
          />
        </>
      )}

      {active === 'application' && (
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">Application</h2>
            <ApplyButton
              vacancyId={vacancy.id}
              label={applications.length > 0 ? 'Apply again' : 'Apply'}
            />
          </div>
          <ApplicationList applications={applications} />
        </Card>
      )}
    </div>
  );
}
