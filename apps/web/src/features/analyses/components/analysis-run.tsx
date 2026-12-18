'use client';

import { Button } from '@/components/ui/button';
import { useJob } from '@/lib/use-job';

export function AnalysisRun({ vacancyId, label }: { vacancyId: string; label: string }) {
  const { run, pending, error } = useJob(vacancyId, 'analyze-fit', {
    badRequest: 'Add requirements to the vacancy first.',
    failed: 'Could not run the analysis, try again.',
  });

  return (
    <div className="flex items-center gap-3">
      {error && <span className="text-sm text-red-600">{error}</span>}
      <Button variant="primary" onClick={run} disabled={pending}>
        {pending ? 'Analyzing…' : label}
      </Button>
    </div>
  );
}
