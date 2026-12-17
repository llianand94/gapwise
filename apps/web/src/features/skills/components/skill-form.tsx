'use client';

import { SKILL_LEVELS, type Skill } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/field';
import { useSubmit } from '@/lib/use-submit';
import { addSkill, changeSkill } from '../actions';

/** Adds a skill, or edits `skill` in place when given; `onDone` closes the editor. */
export function SkillForm({ skill, onDone }: { skill?: Skill; onDone?: () => void }) {
  const { submit, error } = useSubmit(
    (formData) => (skill ? changeSkill(formData) : addSkill(formData)),
    onDone,
  );

  return (
    <form action={submit} className="flex flex-wrap items-center gap-2">
      {skill && <input type="hidden" name="id" value={skill.id} />}
      <Input
        name="name"
        defaultValue={skill?.name}
        placeholder="Skill, e.g. TypeScript"
        required
        autoFocus={Boolean(skill)}
        className="flex-1"
      />
      <Input
        name="years"
        type="number"
        min={0}
        max={60}
        defaultValue={skill?.years ?? ''}
        placeholder="Years"
        className="w-24"
      />
      <Select name="level" defaultValue={skill?.level ?? ''} className="w-auto">
        <option value="">Level</option>
        {SKILL_LEVELS.map((level) => (
          <option key={level} value={level}>
            {level}
          </option>
        ))}
      </Select>
      {/* ml-auto keeps the group at the right edge of the last line, also when the row wraps */}
      <div className="ml-auto flex items-center gap-2">
        <label className="flex cursor-pointer select-none items-center gap-2 px-1 text-sm">
          <input
            type="checkbox"
            name="confirmed"
            defaultChecked={skill?.confirmed}
            className="size-4 accent-accent"
          />
          Confirmed
        </label>
        <Button variant="primary">{skill ? 'Save' : 'Add'}</Button>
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
