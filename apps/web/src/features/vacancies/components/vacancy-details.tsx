import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card } from '@/components/ui/page';
import { getApplications } from '@/features/applications/api';
import { ApplicationList } from '@/features/applications/components/application-list';
import { ApplyButton } from '@/features/applications/components/apply-button';
import { getRequirements } from '@/features/requirements/api';
import { RequirementForm } from '@/features/requirements/components/requirement-form';
import { RequirementSuggest } from '@/features/requirements/components/requirement-suggest';
import { RequirementList } from '@/features/requirements/components/requirement-list';
import { getVacancy } from '../api';

export async function VacancyDetails({ id }: { id: string }) {
  const vacancy = await getVacancy(id);
  if (!vacancy) notFound();
  const [applications, requirements] = await Promise.all([
    getApplications(id),
    getRequirements(id),
  ]);

  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900">
        ← All vacancies
      </Link>

      <div>
        <h1 className="text-2xl font-semibold">{vacancy.title}</h1>
        <p className="mt-1 text-zinc-500">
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
      </div>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Applications</h2>
          <ApplyButton vacancyId={vacancy.id} />
        </div>
        <ApplicationList applications={applications} />
      </Card>

      <Card className="space-y-3">
        <h2 className="text-lg font-medium">Requirements</h2>
        <RequirementList requirements={requirements} />
        <RequirementForm vacancyId={vacancy.id} />
        <RequirementSuggest vacancyId={vacancy.id} />
      </Card>

      <Card className="space-y-2">
        <h2 className="text-lg font-medium">Description</h2>
        <p className="whitespace-pre-wrap text-sm leading-6">{vacancy.description}</p>
      </Card>
    </div>
  );
}
