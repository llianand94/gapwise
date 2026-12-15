import { APPLICATION_STATUSES, type JobApplication } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/field';
import { changeApplication, removeApplication } from '../actions';

export function ApplicationRow({ application }: { application: JobApplication }) {
  return (
    <li className="flex flex-wrap items-center gap-2">
      {/* key: remount after an update, an uncontrolled <select> ignores a new defaultValue */}
      <form
        key={`${application.status}|${application.notes}`}
        action={changeApplication}
        className="flex flex-1 flex-wrap items-center gap-2"
      >
        <input type="hidden" name="id" value={application.id} />
        <Select compact name="status" defaultValue={application.status}>
          {APPLICATION_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </Select>
        <Input
          compact
          name="notes"
          defaultValue={application.notes ?? ''}
          placeholder="Notes"
          className="flex-1"
        />
        <Button>Update</Button>
      </form>
      <form action={removeApplication}>
        <input type="hidden" name="id" value={application.id} />
        <Button>Delete</Button>
      </form>
    </li>
  );
}
