'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/field';
import { useSubmit } from '@/lib/use-submit';
import { addRequirementsAction } from '../actions';

export function RequirementForm({ vacancyId }: { vacancyId: string }) {
  const { submit, error, pending } = useSubmit(
    addRequirementsAction,
    undefined,
    'Could not add requirements, try again.',
  );

  return (
    <form
      action={submit}
      className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3"
    >
      <input type="hidden" name="vacancyId" value={vacancyId} />
      <Input
        compact
        name="names"
        placeholder="TypeScript, NestJS, PostgreSQL"
        required
        className="flex-1"
      />
      <Button disabled={pending}>Add</Button>
      {error && <p className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}
