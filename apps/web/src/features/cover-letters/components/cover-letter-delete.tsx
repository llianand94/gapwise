'use client';

import { Button } from '@/components/ui/button';
import { useSubmit } from '@/lib/use-submit';
import { removeCoverLetter } from '../actions';

export function CoverLetterDelete({ id, vacancyId }: { id: string; vacancyId: string }) {
  const { submit, error, pending } = useSubmit(
    removeCoverLetter,
    undefined,
    'Could not delete, try again.',
  );

  return (
    <form action={submit} className="text-right">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="vacancyId" value={vacancyId} />
      <Button variant="danger" disabled={pending}>
        Delete
      </Button>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </form>
  );
}
