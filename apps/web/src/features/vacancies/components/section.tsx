import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { SectionErrorBoundary } from './section-error';

/** A part of the page that loads its own data: it streams in and fails on its own. */
export function Section({
  title,
  children,
  fallback = <div className="h-24 animate-pulse rounded-lg bg-slate-100" />,
}: {
  /** Used in the error message: "Could not load <title>." */
  title: string;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  return (
    <SectionErrorBoundary title={title}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </SectionErrorBoundary>
  );
}
