'use client';

import { catchError, type ErrorInfo } from 'next/error';
import { Button } from '@/components/ui/button';

function SectionErrorFallback({ title }: { title: string }, { retry }: ErrorInfo) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
      <p className="text-sm text-red-700">Could not load {title}.</p>
      <Button onClick={() => retry()}>Try again</Button>
    </div>
  );
}

/** An error boundary per page section: one failing request does not take the page down. */
export const SectionErrorBoundary = catchError(SectionErrorFallback);
