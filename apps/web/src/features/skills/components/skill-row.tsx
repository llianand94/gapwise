'use client';

import type { Skill } from '@gapwise/shared';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { menuItemClass, RowMenu } from '@/components/ui/menu';
import { confirmSkill, removeSkill } from '../actions';
import { SkillForm } from './skill-form';

export function SkillRow({ skill }: { skill: Skill }) {
  const [editing, setEditing] = useState(false);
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
          <span className="ml-2 text-sm text-zinc-500">{details.join(' · ')}</span>
        )}
      </div>
      {skill.confirmed ? (
        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">
          confirmed
        </span>
      ) : (
        <form action={confirmSkill}>
          <input type="hidden" name="id" value={skill.id} />
          <Button>Confirm</Button>
        </form>
      )}
      <RowMenu label={`Actions for ${skill.name}`}>
        <button type="button" onClick={() => setEditing(true)} className={menuItemClass}>
          Edit
        </button>
        <form action={removeSkill}>
          <input type="hidden" name="id" value={skill.id} />
          <button className={`${menuItemClass} text-red-600`}>Delete</button>
        </form>
      </RowMenu>
    </li>
  );
}
