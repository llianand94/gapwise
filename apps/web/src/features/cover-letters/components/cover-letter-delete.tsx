'use client';

import { Button } from '@/components/ui/button';
import { ConfirmDelete } from '@/components/ui/confirm-delete';
import { removeCoverLetter } from '../actions';

export function CoverLetterDelete({ id, vacancyId }: { id: string; vacancyId: string }) {
  return (
    <div className="text-right">
      <ConfirmDelete
        title="Delete this cover letter?"
        description="This draft will be removed."
        action={removeCoverLetter}
        fields={{ id, vacancyId }}
        trigger={(open) => (
          <Button variant="danger" type="button" onClick={open}>
            Delete
          </Button>
        )}
      />
    </div>
  );
}
