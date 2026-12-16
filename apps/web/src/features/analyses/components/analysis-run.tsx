'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { runAnalysisAction } from '../actions';

export function AnalysisRun({ vacancyId, label }: { vacancyId: string; label: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function run() {
    setError(null);
    startTransition(async () => setError(await runAnalysisAction(vacancyId)));
  }

  return (
    <div className="flex items-center gap-3">
      {error && <span className="text-sm text-red-600">{error}</span>}
      <Button variant="primary" onClick={run} disabled={pending}>
        {pending ? 'Analyzing…' : label}
      </Button>
    </div>
  );
}
