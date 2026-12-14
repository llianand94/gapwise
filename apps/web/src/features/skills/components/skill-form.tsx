import { SKILL_LEVELS } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/field';
import { addSkill } from '../actions';

export function SkillForm() {
  return (
    <form action={addSkill} className="space-y-3">
      <h2 className="text-lg font-medium">Add skill</h2>
      <div className="flex flex-wrap items-center gap-2">
        <Input name="name" placeholder="Skill, e.g. TypeScript" required className="flex-1" />
        <Input name="years" type="number" min={0} max={60} placeholder="Years" className="w-24" />
        <Select name="level" defaultValue="" className="w-auto">
          <option value="">Level</option>
          {SKILL_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </Select>
        <label className="flex items-center gap-1 text-sm">
          <input type="checkbox" name="confirmed" /> Confirmed
        </label>
        <Button variant="primary">Add</Button>
      </div>
    </form>
  );
}
