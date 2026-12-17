import type { ReactNode } from 'react';

export const badgeTones = {
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  green: 'bg-green-50 text-green-700 ring-green-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  slate: 'bg-slate-50 text-slate-600 ring-slate-200',
};

export const badgeDots = {
  blue: 'bg-blue-500',
  amber: 'bg-amber-500',
  green: 'bg-green-500',
  red: 'bg-red-500',
  slate: 'bg-slate-400',
};

export type BadgeTone = keyof typeof badgeTones;

/** A small pill with a colored dot. */
export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-[3px] text-sm font-medium capitalize ring-1 ring-inset ${badgeTones[tone]}`}
    >
      <span className={`size-2 rounded-full ${badgeDots[tone]}`} />
      {children}
    </span>
  );
}
