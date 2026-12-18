'use client';

import { APPLICATION_STATUSES, type JobApplication } from '@gapwise/shared';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/field';
import { menuItemClass, RowMenu } from '@/components/ui/menu';
import { useSubmit } from '@/lib/use-submit';
import { changeApplication, removeApplication } from '../actions';
import { ApplicationStepper } from './application-stepper';

/** `appliedLabel` is formatted on the server so the date does not depend on the browser's timezone. */
export function ApplicationRow({
  application,
  appliedLabel,
  muted = false,
}: {
  application: JobApplication;
  appliedLabel: string;
  /** Older applications: white card instead of the tinted one, so the current one stands out. */
  muted?: boolean;
}) {
  const card = `rounded-lg border border-slate-200 px-4 py-3 ${muted ? 'bg-white' : 'bg-slate-50'}`;
  const [editing, setEditing] = useState(false);

  const { submit: save, error } = useSubmit(changeApplication, () => setEditing(false));
  const remove = useSubmit(removeApplication, undefined, 'Could not delete, try again.');

  if (editing) {
    return (
      <li className={card}>
        <form action={save} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={application.id} />
          <Select name="status" defaultValue={application.status} className="w-auto">
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Select>
          <Input
            name="notes"
            defaultValue={application.notes ?? ''}
            placeholder="Notes"
            autoFocus
            className="flex-1"
          />
          <div className="ml-auto flex items-center gap-2">
            <Button variant="primary">Save</Button>
            <Button type="button" size="md" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
          {error && <p className="w-full text-sm text-red-600">{error}</p>}
        </form>
      </li>
    );
  }

  return (
    <li className={`space-y-3 ${card}`}>
      <div className="flex items-center justify-between gap-3">
        <ApplicationStepper status={application.status} />
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Applied {appliedLabel}</span>
          <RowMenu label="Application actions">
            <button type="button" onClick={() => setEditing(true)} className={menuItemClass}>
              Edit
            </button>
            <form action={remove.submit}>
              <input type="hidden" name="id" value={application.id} />
              <input type="hidden" name="vacancyId" value={application.vacancyId} />
              <button disabled={remove.pending} className={`${menuItemClass} text-red-600`}>
                Delete
              </button>
            </form>
            {remove.error && <p className="px-3 py-1.5 text-xs text-red-600">{remove.error}</p>}
          </RowMenu>
        </div>
      </div>
      {application.notes ? (
        <p className="whitespace-pre-wrap text-sm text-slate-700">{application.notes}</p>
      ) : (
        <p className="text-sm text-slate-400">No notes</p>
      )}
    </li>
  );
}
