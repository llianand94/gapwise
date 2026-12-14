import { getSkills } from '../api';
import { SkillRow } from './skill-row';

export async function SkillList() {
  const skills = await getSkills();

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-medium">Skills ({skills.length})</h2>
      {skills.length === 0 && <p className="text-zinc-500">No skills yet.</p>}
      <ul className="space-y-2">
        {skills.map((skill) => (
          <SkillRow key={skill.id} skill={skill} />
        ))}
      </ul>
    </section>
  );
}
