import { APPLICATION_STATUSES, type JobApplication, type Vacancy } from '@gapwise/shared';
import { applyToVacancy, changeApplication, removeApplication } from './actions';

const field = 'rounded border border-zinc-300 bg-transparent px-2 py-1 text-sm';
const button = 'rounded border border-zinc-300 px-3 py-1 text-sm hover:bg-zinc-100';

function ApplicationRow({ application }: { application: JobApplication }) {
  return (
    <li className="flex flex-wrap items-center gap-2">
      <form action={changeApplication} className="flex flex-1 flex-wrap items-center gap-2">
        <input type="hidden" name="id" value={application.id} />
        <select name="status" defaultValue={application.status} className={field}>
          {APPLICATION_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <input
          name="notes"
          defaultValue={application.notes ?? ''}
          placeholder="Notes"
          className={`${field} flex-1`}
        />
        <button className={button}>Update</button>
      </form>
      <form action={removeApplication}>
        <input type="hidden" name="id" value={application.id} />
        <button className={button}>Delete</button>
      </form>
    </li>
  );
}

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
        <form action={applyToVacancy}>
          <input type="hidden" name="vacancyId" value={vacancy.id} />
          <button className={button}>Apply</button>
        </form>
      </div>
      {applications.length === 0 ? (
        <p className="text-sm text-zinc-500">Saved, not applied yet.</p>
      ) : (
        <ul className="space-y-2">
          {applications.map((application) => (
            <ApplicationRow key={application.id} application={application} />
          ))}
        </ul>
      )}
    </li>
  );
}
