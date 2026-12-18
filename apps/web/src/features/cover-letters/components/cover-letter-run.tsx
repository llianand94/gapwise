'use client';

import { Button } from '@/components/ui/button';
import { useJob } from '@/lib/use-job';

export function CoverLetterRun({ vacancyId, label }: { vacancyId: string; label: string }) {
  const { run, pending, error } = useJob(vacancyId, 'draft-cover-letter', {
    badRequest: 'Run the fit analysis first.',
    failed: 'Could not draft the letter, try again.',
  });

  return (
    <div className="flex items-center gap-3">
      {error && <span className="text-sm text-red-600">{error}</span>}
      <Button variant="primary" onClick={run} disabled={pending}>
        {pending ? 'Drafting…' : label}
      </Button>
    </div>
  );
}
