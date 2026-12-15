import type { JobApplication, Vacancy } from '@gapwise/shared';
import Link from 'next/link';
import { StatusBadge } from '@/features/applications/components/status-badge';
import { Card } from '@/components/ui/page';

export function VacancyCard({
  vacancy,
  applications,
}: {
  vacancy: Vacancy;
  applications: JobApplication[];
}) {
  // applications come newest first from the API
  const latest = applications[0]?.status ?? null;

  return (
    <li>
      <Link href={`/vacancies/${vacancy.id}`} className="block">
        <Card className="flex items-center justify-between gap-4 hover:border-slate-400">
          <div>
            <div className="font-medium">{vacancy.title}</div>
            <div className="text-sm text-slate-500">{vacancy.company}</div>
          </div>
          <div className="flex items-center gap-2">
            {applications.length > 1 && (
              <span className="text-xs text-slate-500">{applications.length} applications</span>
            )}
            <StatusBadge status={latest} />
          </div>
        </Card>
      </Link>
    </li>
  );
}
