import { SectionHeader } from '@/components/ui/section-header';
import { Card } from '@/components/ui/page';
import { getSkills } from '../api';
import { SkillAdd } from './skill-add';
import { SkillRow } from './skill-row';

export async function SkillList() {
  const skills = await getSkills();
  // confirmed first: those are the ones the analysis relies on
  const sorted = [...skills].sort((a, b) => Number(b.confirmed) - Number(a.confirmed));

  return (
    <section className="space-y-3">
      <SectionHeader
        title="Skills"
        confirmed={skills.filter((s) => s.confirmed).length}
        total={skills.length}
      >
        <SkillAdd />
      </SectionHeader>
      {skills.length > 0 && (
        <Card>
          <ul className="divide-y divide-slate-100">
            {sorted.map((skill) => (
              <SkillRow key={skill.id} skill={skill} />
            ))}
          </ul>
        </Card>
      )}
    </section>
  );
}
