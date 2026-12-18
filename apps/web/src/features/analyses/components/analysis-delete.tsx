'use client';

import { Button } from '@/components/ui/button';
import { ConfirmDelete } from '@/components/ui/confirm-delete';
import { removeAnalysis } from '../actions';

export function AnalysisDelete({ id, vacancyId }: { id: string; vacancyId: string }) {
  return (
    <div className="border-t border-slate-200 pt-3 text-right">
      <ConfirmDelete
        title="Delete this analysis?"
        description="Cover letters written from it stay, but lose their link to the analysis."
        action={removeAnalysis}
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
