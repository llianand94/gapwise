import type { JobApplication } from '@gapwise/shared';
import { ApplicationRow } from './application-row';

export function ApplicationList({ applications }: { applications: JobApplication[] }) {
  if (applications.length === 0) {
    return <p className="text-sm text-slate-500">Saved, not applied yet.</p>;
  }

  const [latest, ...history] = applications;

  return (
    <div className="space-y-3">
      <ul>
        <ApplicationRow application={latest} />
      </ul>
      {history.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer text-slate-500">
            Earlier applications ({history.length})
          </summary>
          <ul className="mt-2 space-y-2">
            {history.map((application) => (
              <ApplicationRow key={application.id} application={application} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
