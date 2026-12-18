'use client';

import type { VacancyRequirement } from '@gapwise/shared';
import { useSubmit } from '@/lib/use-submit';
import { removeRequirement } from '../actions';

function Chip({ requirement }: { requirement: VacancyRequirement }) {
  const remove = useSubmit(removeRequirement, undefined, 'Could not delete, try again.');
  const style = requirement.matched
    ? 'border-green-200 bg-green-50 text-green-800'
    : 'border-red-200 bg-red-50 text-red-800';

  return (
    <li className={`flex items-center gap-1 rounded-full border py-0.5 pl-3 pr-1 text-sm ${style}`}>
      <span>
        {requirement.matched ? '✓' : '✗'} {requirement.name}
      </span>
      <form action={remove.submit}>
        <input type="hidden" name="id" value={requirement.id} />
        <input type="hidden" name="vacancyId" value={requirement.vacancyId} />
        <button
          disabled={remove.pending}
          aria-label={`Remove ${requirement.name}`}
          className="rounded-full px-1.5 hover:bg-black/10"
        >
          ×
        </button>
      </form>
      {remove.error && <span className="pr-2 text-xs text-red-700">{remove.error}</span>}
    </li>
  );
}
export function RequirementList({ requirements }: { requirements: VacancyRequirement[] }) {
  if (requirements.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No requirements yet. Add the skills the posting asks for.
      </p>
    );
  }

  const matched = requirements.filter((r) => r.matched).length;

  return (
    <div className="space-y-2">
      <p className="text-sm text-slate-600">
        You cover <span className="font-medium">{matched}</span> of {requirements.length}.
        {matched < requirements.length && ' Red ones are your gaps.'}
      </p>
      <ul className="flex flex-wrap gap-2">
        {requirements.map((requirement) => (
          <Chip key={requirement.id} requirement={requirement} />
        ))}
      </ul>
    </div>
  );
}
