import type { ReactNode } from 'react';

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-xl font-semibold">{title}</h1>
        {description && <p className="mt-1 text-slate-500">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-slate-200 bg-white p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

/** A form (or any block) hidden behind a summary until the user opens it. */
export function Collapsible({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-lg border border-slate-200 bg-white shadow-sm">
      <summary className="cursor-pointer select-none px-4 py-3 font-medium">{title}</summary>
      <div className="border-t border-slate-200 p-4">{children}</div>
    </details>
  );
}

export function CurrentLabel({ children = 'Current' }: { children?: ReactNode }) {
  return <h3 className="text-xs font-medium uppercase tracking-wide text-slate-500">{children}</h3>;
}

export const historyClass = 'border-t border-slate-200 pt-3 text-sm';
