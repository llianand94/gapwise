'use client';

import type { ProfileFact } from '@gapwise/shared';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { menuItemClass, RowMenu } from '@/components/ui/menu';
import { ConfirmDelete } from '@/components/ui/confirm-delete';
import { useSubmit } from '@/lib/use-submit';
import { confirmProfileFact, removeProfileFact } from '../actions';
import { FactForm } from './fact-form';

export function FactRow({ fact }: { fact: ProfileFact }) {
  const [editing, setEditing] = useState(false);
  const confirm = useSubmit(confirmProfileFact, undefined, 'Could not confirm, try again.');

  if (editing) {
    return (
      <li className="py-2">
        <FactForm fact={fact} onDone={() => setEditing(false)} />
      </li>
    );
  }

  return (
    <li className="flex items-start gap-3 py-2">
      <div className="flex-1">
        <p className="font-medium">{fact.title}</p>
        {fact.details && (
          <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-500">{fact.details}</p>
        )}
      </div>
      {fact.confirmed ? (
        <Badge tone="green">confirmed</Badge>
      ) : (
        <>
          <form action={confirm.submit}>
            <input type="hidden" name="id" value={fact.id} />
            <Button disabled={confirm.pending}>Confirm</Button>
          </form>
          {confirm.error && <span className="text-sm text-red-600">{confirm.error}</span>}
        </>
      )}
      <RowMenu label={`Actions for ${fact.title}`}>
        <button type="button" onClick={() => setEditing(true)} className={menuItemClass}>
          Edit
        </button>
        <ConfirmDelete
          title={`Delete "${fact.title}"?`}
          description="Analyses and cover letters will no longer be able to use this fact."
          action={removeProfileFact}
          fields={{ id: fact.id }}
          trigger={(open) => (
            <button type="button" onClick={open} className={`${menuItemClass} text-red-600`}>
              Delete
            </button>
          )}
        />
      </RowMenu>
    </li>
  );
}
