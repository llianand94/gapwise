import type { JobApplication } from '@gapwise/shared';
import { ApplicationRow } from './application-row';

export function ApplicationList({ applications }: { applications: JobApplication[] }) {
  if (applications.length === 0) {
    return <p className="text-sm text-zinc-500">Saved, not applied yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {applications.map((application) => (
        <ApplicationRow key={application.id} application={application} />
      ))}
    </ul>
  );
}
