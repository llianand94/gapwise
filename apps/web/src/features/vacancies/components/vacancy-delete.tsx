'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSubmit } from '@/lib/use-submit';
import { removeVacancy } from '../actions';

/** Two steps on purpose: the delete also removes the vacancy's analyses, letters and applications. */
export function VacancyDelete({ id }: { id: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const { submit, error, pending } = useSubmit(
    removeVacancy,
    () => router.push('/'),
    'Could not delete, try again.',
  );

  if (!confirming) {
    return (
      <Button variant="danger" type="button" onClick={() => setConfirming(true)}>
        Delete vacancy
      </Button>
    );
  }

  return (
    <form action={submit} className="flex flex-wrap items-center justify-end gap-2">
      <input type="hidden" name="id" value={id} />
      <span className="text-sm text-slate-600">
        Delete this vacancy with its requirements, analyses, letters and applications?
      </span>
      <Button type="button" onClick={() => setConfirming(false)} disabled={pending}>
        Cancel
      </Button>
      <Button variant="danger" disabled={pending}>
        {pending ? 'Deleting…' : 'Delete'}
      </Button>
      {error && <p className="w-full text-right text-sm text-red-600">{error}</p>}
    </form>
  );
}
