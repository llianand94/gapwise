import type { JobApplication } from '@gapwise/shared';
import { ApplicationRow } from './application-row';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export function ApplicationList({ applications }: { applications: JobApplication[] }) {
  if (applications.length === 0) {
    return <p className="text-sm text-slate-500">Saved, not applied yet.</p>;
  }

  const [latest, ...history] = applications;

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-xs font-medium uppercase tracking-wide text-slate-500">Current</h3>
        <ul>
          <ApplicationRow application={latest} appliedLabel={formatDate(latest.appliedAt)} />
        </ul>
      </div>
      {history.length > 0 && (
        <details className="border-t border-slate-200 pt-3 text-sm">
          <summary className="cursor-pointer text-slate-500">
            Earlier applications ({history.length})
          </summary>
          <ul className="mt-3 space-y-2">
            {history.map((application) => (
              <ApplicationRow
                key={application.id}
                application={application}
                muted
                appliedLabel={formatDate(application.appliedAt)}
              />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
