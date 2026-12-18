'use client';

import type { Skill } from '@gapwise/shared';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { menuItemClass, RowMenu } from '@/components/ui/menu';
import { ConfirmDelete } from '@/components/ui/confirm-delete';
import { useSubmit } from '@/lib/use-submit';
import { confirmSkill, removeSkill } from '../actions';
import { SkillForm } from './skill-form';

export function SkillRow({ skill }: { skill: Skill }) {
  const [editing, setEditing] = useState(false);
  const confirm = useSubmit(confirmSkill, undefined, 'Could not confirm, try again.');
  const details = [skill.level, skill.years != null && `${skill.years} y`].filter(Boolean);

  if (editing) {
    return (
      <li className="py-2">
        <SkillForm skill={skill} onDone={() => setEditing(false)} />
      </li>
    );
  }

  return (
    <li className="flex items-center gap-3 py-2">
      <div className="flex-1">
        <span className="font-medium">{skill.name}</span>
        {details.length > 0 && (
          <span className="ml-2 text-sm text-slate-500">{details.join(' · ')}</span>
        )}
      </div>
      {skill.confirmed ? (
        <Badge tone="green">confirmed</Badge>
      ) : (
        <>
          <form action={confirm.submit}>
            <input type="hidden" name="id" value={skill.id} />
            <Button disabled={confirm.pending}>Confirm</Button>
          </form>
          {confirm.error && <span className="text-sm text-red-600">{confirm.error}</span>}
        </>
      )}
      <RowMenu label={`Actions for ${skill.name}`}>
        <button type="button" onClick={() => setEditing(true)} className={menuItemClass}>
          Edit
        </button>
        <ConfirmDelete
          title={`Delete ${skill.name}?`}
          description="Requirements that matched this skill will show as not covered."
          action={removeSkill}
          fields={{ id: skill.id }}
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
