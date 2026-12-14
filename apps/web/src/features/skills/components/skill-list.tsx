import { Card } from '@/components/ui/page';
import { getSkills } from '../api';
import { SkillRow } from './skill-row';

export async function SkillList() {
  const skills = await getSkills();

  if (skills.length === 0) return <p className="text-zinc-500">No skills yet.</p>;

  return (
    <Card>
      <ul className="space-y-2">
        {skills.map((skill) => (
          <SkillRow key={skill.id} skill={skill} />
        ))}
      </ul>
    </Card>
  );
}
