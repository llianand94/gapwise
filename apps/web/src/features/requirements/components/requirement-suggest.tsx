'use client';

import type { RequirementSuggestion } from '@gapwise/shared';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { useJob } from '@/lib/use-job';
import { addRequirementsAction } from '../actions';

/** The card heading with the AI button on its right, and the suggestion to review below it. */
export function RequirementSuggest({ vacancyId, title }: { vacancyId: string; title: string }) {
  const [suggestion, setSuggestion] = useState<RequirementSuggestion | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [saving, startTransition] = useTransition();
  const {
    run: suggest,
    pending: suggesting,
    error,
  } = useJob(vacancyId, 'extract-requirements', {
    badRequest: 'Could not get suggestions, add requirements manually.',
    failed: 'Could not get suggestions, add requirements manually.',
    refresh: false,
    onDone: (result) => {
      const found = result as RequirementSuggestion;
      setSuggestion(found);
      setSelected(found.names);
    },
  });
  const pending = saving || suggesting;

  function save(formData: FormData) {
    startTransition(async () => {
      await addRequirementsAction(formData);
      setSuggestion(null);
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-medium">{title}</h2>
        <div className="flex items-center gap-3">
          {error && <span className="text-sm text-red-600">{error}</span>}
          <Button
            variant="primary"
            type="button"
            onClick={suggest}
            disabled={pending}
            title="Reads the vacancy description, nothing to type"
          >
            {suggesting ? 'Suggesting…' : 'Suggest from description'}
          </Button>
        </div>
      </div>
      {suggestion && (
        <form action={save} className="space-y-2 rounded border border-slate-200 p-3">
          <input type="hidden" name="vacancyId" value={vacancyId} />
          <input type="hidden" name="names" value={selected.join('\n')} />
          <p className="text-sm text-slate-500">
            Suggested by {suggestion.source}. Remove what is wrong, then save.
          </p>
          {selected.length === 0 ? (
            <p className="text-sm text-slate-500">
              {suggestion.names.length === 0
                ? 'Nothing found in the description.'
                : 'Nothing left to save.'}
            </p>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {selected.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-sm"
                >
                  {name}
                  <button
                    type="button"
                    aria-label={`Drop ${name}`}
                    onClick={() => setSelected(selected.filter((n) => n !== name))}
                    className="text-slate-400 hover:text-slate-900"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-2">
            <Button variant="primary" disabled={pending || selected.length === 0}>
              Save {selected.length}
            </Button>
            <Button type="button" onClick={() => setSuggestion(null)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
