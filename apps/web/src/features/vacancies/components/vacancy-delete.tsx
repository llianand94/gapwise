'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ConfirmDelete } from '@/components/ui/confirm-delete';
import { removeVacancy } from '../actions';

export function VacancyDelete({ id }: { id: string }) {
  const router = useRouter();

  return (
    <ConfirmDelete
      title="Delete this vacancy?"
      description="Its requirements, analyses, cover letters and applications will be deleted too."
      action={removeVacancy}
      fields={{ id }}
      onDone={() => router.push('/')}
      trigger={(open) => (
        <Button variant="danger" type="button" onClick={open}>
          Delete vacancy
        </Button>
      )}
    />
  );
}
