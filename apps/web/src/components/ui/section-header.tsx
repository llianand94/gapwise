import type { ReactNode } from 'react';

/** Section title with a "N of M confirmed" counter and the add control on the right. */
export function SectionHeader({
  title,
  confirmed,
  total,
  children,
}: {
  title: string;
  confirmed: number;
  total: number;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-medium">
        {title}
        <span className="ml-2 text-sm font-normal text-slate-500">
          {total === 0 ? 'nothing yet' : `${confirmed} of ${total} confirmed`}
        </span>
      </h2>
      {children}
    </div>
  );
}
