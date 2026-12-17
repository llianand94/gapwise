'use client';

import { PROFILE_FACT_KINDS, type ProfileFact } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea } from '@/components/ui/field';
import { useSubmit } from '@/lib/use-submit';
import { addProfileFact, changeProfileFact } from '../actions';
import { KIND_LABELS } from '../kinds';

/** Adds a fact, or edits `fact` in place when given; `onDone` closes the editor. */
export function FactForm({ fact, onDone }: { fact?: ProfileFact; onDone?: () => void }) {
  const { submit, error } = useSubmit(
    (formData) => (fact ? changeProfileFact(formData) : addProfileFact(formData)),
    onDone,
  );

  return (
    <form action={submit} className="flex flex-wrap items-center gap-2">
      {fact && <input type="hidden" name="id" value={fact.id} />}
      <Select name="kind" defaultValue={fact?.kind ?? 'experience'} className="w-auto">
        {PROFILE_FACT_KINDS.map((kind) => (
          <option key={kind} value={kind}>
            {KIND_LABELS[kind]}
          </option>
        ))}
      </Select>
      <Input
        name="title"
        defaultValue={fact?.title}
        placeholder="e.g. Backend developer at Acme, 2021–2024"
        required
        autoFocus={Boolean(fact)}
        className="flex-1"
      />
      <Textarea
        name="details"
        defaultValue={fact?.details ?? ''}
        placeholder="Details (optional)"
        rows={2}
        className="basis-full"
      />
      <div className="ml-auto flex items-center gap-2">
        <label className="flex cursor-pointer select-none items-center gap-2 px-1 text-sm">
          <input
            type="checkbox"
            name="confirmed"
            defaultChecked={fact?.confirmed}
            className="size-4 accent-accent"
          />
          Confirmed
        </label>
        <Button variant="primary">{fact ? 'Save' : 'Add'}</Button>
        {onDone && (
          <Button type="button" size="md" onClick={onDone}>
            Cancel
          </Button>
        )}
      </div>
      {error && <p className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}
