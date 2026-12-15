import { SKILL_LEVELS, type Skill } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/field';
import { changeSkill, removeSkill } from '../actions';

export function SkillRow({ skill }: { skill: Skill }) {
  return (
    <li className="flex flex-wrap items-center gap-2">
      {/* key: remount after an update, an uncontrolled <select> ignores a new defaultValue */}
      <form
        key={`${skill.name}|${skill.years}|${skill.level}|${skill.confirmed}`}
        action={changeSkill}
        className="flex flex-1 flex-wrap items-center gap-2"
      >
        <input type="hidden" name="id" value={skill.id} />
        <Input compact name="name" defaultValue={skill.name} required className="flex-1" />
        <Input
          compact
          name="years"
          type="number"
          min={0}
          max={60}
          defaultValue={skill.years ?? ''}
          placeholder="Years"
          className="w-20"
        />
        <Select compact name="level" defaultValue={skill.level ?? ''}>
          <option value="">Level</option>
          {SKILL_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </Select>
        <label className="flex items-center gap-1 text-sm">
          <input type="checkbox" name="confirmed" defaultChecked={skill.confirmed} /> Confirmed
        </label>
        <Button>Update</Button>
      </form>
      <form action={removeSkill}>
        <input type="hidden" name="id" value={skill.id} />
        <Button>Delete</Button>
      </form>
    </li>
  );
}
