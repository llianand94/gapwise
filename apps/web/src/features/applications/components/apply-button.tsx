'use client';

import { Button } from '@/components/ui/button';
import { useSubmit } from '@/lib/use-submit';
import { applyToVacancy } from '../actions';

export function ApplyButton({ vacancyId, label = 'Apply' }: { vacancyId: string; label?: string }) {
  const { submit, error, pending } = useSubmit(
    applyToVacancy,
    undefined,
    'Could not apply, try again.',
  );

  return (
    <div className="flex items-center gap-2">
      <form action={submit}>
        <input type="hidden" name="vacancyId" value={vacancyId} />
        <Button disabled={pending}>{label}</Button>
      </form>
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
