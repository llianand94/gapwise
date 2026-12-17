'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { runCoverLetterAction } from '../actions';

export function CoverLetterRun({ vacancyId, label }: { vacancyId: string; label: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function run() {
    setError(null);
    startTransition(async () => setError(await runCoverLetterAction(vacancyId)));
  }

  return (
    <div className="flex items-center gap-3">
      {error && <span className="text-sm text-red-600">{error}</span>}
      <Button variant="primary" onClick={run} disabled={pending}>
        {pending ? 'Drafting…' : label}
      </Button>
    </div>
  );
}
