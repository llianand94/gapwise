'use client';

import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { useState, useTransition, type ChangeEvent } from 'react';
import { changeApplicationStatus } from '../actions';

// Same colors as the Badge pill in status-badge.tsx.
const tones: Record<ApplicationStatus, string> = {
  applied: 'bg-blue-50 text-blue-700 ring-blue-200',
  interview: 'bg-amber-50 text-amber-700 ring-amber-200',
  offer: 'bg-green-50 text-green-700 ring-green-200',
  rejected: 'bg-red-50 text-red-700 ring-red-200',
  withdrawn: 'bg-slate-50 text-slate-600 ring-slate-200',
};

/** Compact status control for the vacancy header. Saves on change. */
export function StatusSelect({
  applicationId,
  status,
}: {
  applicationId: string;
  status: ApplicationStatus;
}) {
  const [value, setValue] = useState(status);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value as ApplicationStatus;
    setValue(next);
    setError(null);
    startTransition(async () => {
      const failed = await changeApplicationStatus(applicationId, next);
      if (failed) {
        setValue(status);
        setError('Could not change the status.');
      }
    });
  }

  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`relative inline-flex items-center rounded-full ring-1 ring-inset transition hover:ring-2 ${tones[value]} ${isPending ? 'opacity-60' : ''}`}
      >
        <select
          aria-label="Application status"
          value={value}
          disabled={isPending}
          onChange={handleChange}
          className="cursor-pointer appearance-none rounded-full bg-transparent py-[3px] pr-9 pl-3 text-sm font-medium capitalize focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-wait"
        >
          {APPLICATION_STATUSES.map((option) => (
            <option key={option} value={option} className="bg-white text-slate-900">
              {option}
            </option>
          ))}
        </select>
        {/* a separate chevron segment, so it is clear the pill opens a list */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 flex w-7 items-center justify-center rounded-r-full border-l border-current/25 bg-black/5"
        >
          <svg
            viewBox="0 0 12 12"
            className="size-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </span>
  );
}
