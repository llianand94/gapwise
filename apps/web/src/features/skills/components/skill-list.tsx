import { Card } from '@/components/ui/page';
import { getSkills } from '../api';
import { SkillRow } from './skill-row';

export async function SkillList() {
  const skills = await getSkills();

  if (skills.length === 0) return <p className="text-slate-500">No skills yet.</p>;

  // confirmed first: those are the ones the analysis relies on
  const sorted = [...skills].sort((a, b) => Number(b.confirmed) - Number(a.confirmed));

  return (
    <Card>
      <ul className="divide-y divide-slate-100">
        {sorted.map((skill) => (
          <SkillRow key={skill.id} skill={skill} />
        ))}
      </ul>
    </Card>
  );
}
