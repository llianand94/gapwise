'use client';

import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import { useState, useTransition } from 'react';
import { badgeDots, badgeTones } from '@/components/ui/badge';
import { Dropdown, menuItemClass } from '@/components/ui/menu';
import { changeApplicationStatus } from '../actions';
import { statusTones } from './status-badge';

/** Compact status control for the vacancy header: a badge that opens a menu, saves on choice. */
export function StatusSelect({
  applicationId,
  status,
}: {
  applicationId: string;
  status: ApplicationStatus;
}) {
  const [value, setValue] = useState(status);
  // The status can also change elsewhere (the Application tab) and arrive as a new prop;
  // useState keeps its first value, so follow the prop when it changes.
  const [seen, setSeen] = useState(status);
  if (status !== seen) {
    setSeen(status);
    setValue(status);
  }
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function choose(next: ApplicationStatus, close: () => void) {
    close();
    if (next === value) return;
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
      <Dropdown
        trigger={({ open, toggle }) => (
          <button
            type="button"
            aria-label="Application status"
            aria-haspopup="menu"
            aria-expanded={open}
            disabled={isPending}
            onClick={toggle}
            className={`inline-flex items-center gap-2 rounded-full py-[3px] pr-1.5 pl-3 text-sm font-medium capitalize ring-1 ring-inset transition hover:ring-2 disabled:opacity-60 ${badgeTones[statusTones[value]]}`}
          >
            <span className={`size-2 rounded-full ${badgeDots[statusTones[value]]}`} />
            {value}
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/5">
              <svg
                viewBox="0 0 12 12"
                className={`size-3 transition-transform ${open ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        )}
      >
        {(close) => (
          <ul role="menu">
            {APPLICATION_STATUSES.map((option) => (
              <li key={option} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={option === value}
                  onClick={() => choose(option, close)}
                  className={`${menuItemClass} flex items-center gap-2 capitalize`}
                >
                  <span className={`size-2 rounded-full ${badgeDots[statusTones[option]]}`} />
                  <span className="flex-1">{option}</span>
                  {option === value && <span aria-hidden>✓</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Dropdown>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </span>
  );
}
