import { Card } from '@/components/ui/page';
import { getAnalyses } from '@/features/analyses/api';
import { AnalysisSection } from '@/features/analyses/components/analysis-section';
import { VerdictBadge } from '@/features/analyses/components/verdict-badge';
import { getApplications } from '@/features/applications/api';
import { ApplicationList } from '@/features/applications/components/application-list';
import { ApplyButton } from '@/features/applications/components/apply-button';
import { StatusBadge } from '@/features/applications/components/status-badge';
import { StatusSelect } from '@/features/applications/components/status-select';
import { getCoverLetters } from '@/features/cover-letters/api';
import { CoverLetterSection } from '@/features/cover-letters/components/cover-letter-section';
import { getRequirements } from '@/features/requirements/api';
import { RequirementForm } from '@/features/requirements/components/requirement-form';
import { RequirementList } from '@/features/requirements/components/requirement-list';
import { RequirementSuggest } from '@/features/requirements/components/requirement-suggest';

// Each panel fetches only what it shows. The getters are cached per request, so two panels
// asking for the same list cost one API call.

/** Application status and fit verdict next to the title. */
export async function HeaderBadges({ vacancyId }: { vacancyId: string }) {
  const [applications, analyses] = await Promise.all([
    getApplications(vacancyId),
    getAnalyses(vacancyId),
  ]);
  const latest = applications[0];
  return (
    <>
      {latest ? (
        <StatusSelect applicationId={latest.id} status={latest.status} />
      ) : (
        <StatusBadge status={null} />
      )}
      {analyses[0] && <VerdictBadge verdict={analyses[0].verdict} />}
    </>
  );
}

export async function CoverageLine({ vacancyId }: { vacancyId: string }) {
  const requirements = await getRequirements(vacancyId);
  if (requirements.length === 0) return null;
  const matched = requirements.filter((r) => r.matched).length;
  return (
    <p className="text-sm text-slate-600">
      You cover <span className="font-medium">{matched}</span> of {requirements.length} requirements
    </p>
  );
}

export async function RequirementsPanel({ vacancyId }: { vacancyId: string }) {
  const requirements = await getRequirements(vacancyId);
  return (
    <Card className="space-y-3">
      <RequirementSuggest vacancyId={vacancyId} title="Requirements" />
      <RequirementList requirements={requirements} />
      <RequirementForm vacancyId={vacancyId} />
    </Card>
  );
}

export async function AnalysisPanel({ vacancyId }: { vacancyId: string }) {
  const [analyses, requirements] = await Promise.all([
    getAnalyses(vacancyId),
    getRequirements(vacancyId),
  ]);
  return (
    <AnalysisSection
      vacancyId={vacancyId}
      analyses={analyses}
      requirementNames={requirements.map((r) => r.name)}
    />
  );
}

export async function CoverLetterPanel({ vacancyId }: { vacancyId: string }) {
  const [letters, analyses] = await Promise.all([
    getCoverLetters(vacancyId),
    getAnalyses(vacancyId),
  ]);
  return (
    <CoverLetterSection
      vacancyId={vacancyId}
      letters={letters}
      hasAnalysis={analyses.length > 0}
      latestAnalysisAt={analyses[0]?.createdAt ?? null}
    />
  );
}

export async function ApplicationPanel({ vacancyId }: { vacancyId: string }) {
  const applications = await getApplications(vacancyId);
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium">Application</h2>
        <ApplyButton
          vacancyId={vacancyId}
          label={applications.length > 0 ? 'Apply again' : 'Apply'}
        />
      </div>
      <ApplicationList applications={applications} />
    </Card>
  );
}
