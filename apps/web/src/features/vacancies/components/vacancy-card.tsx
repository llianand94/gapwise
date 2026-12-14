import type { JobApplication, Vacancy } from '@gapwise/shared';
import { ApplicationList } from '@/features/applications/components/application-list';
import { ApplyButton } from '@/features/applications/components/apply-button';

export function VacancyCard({
  vacancy,
  applications,
}: {
  vacancy: Vacancy;
  applications: JobApplication[];
}) {
  return (
    <li className="space-y-3 rounded border border-zinc-300 p-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-medium">
          {vacancy.title} <span className="text-zinc-500">· {vacancy.company}</span>
        </span>
        <ApplyButton vacancyId={vacancy.id} />
      </div>
      <ApplicationList applications={applications} />
    </li>
  );
}
