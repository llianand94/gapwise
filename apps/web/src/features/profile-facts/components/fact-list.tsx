import { PROFILE_FACT_KINDS } from '@gapwise/shared';
import { Card } from '@/components/ui/page';
import { SectionHeader } from '@/components/ui/section-header';
import { getProfileFacts } from '../api';
import { KIND_LABELS } from '../kinds';
import { FactAdd } from './fact-add';
import { FactRow } from './fact-row';

export async function FactList() {
  const facts = await getProfileFacts();

  return (
    <section className="space-y-3">
      <SectionHeader
        title="Background"
        confirmed={facts.filter((f) => f.confirmed).length}
        total={facts.length}
      >
        <FactAdd />
      </SectionHeader>
      {PROFILE_FACT_KINDS.map((kind) => {
        const ofKind = facts.filter((fact) => fact.kind === kind);
        if (ofKind.length === 0) return null;

        return (
          <Card key={kind}>
            <h3 className="mb-1 text-sm font-medium uppercase tracking-wide text-slate-500">
              {KIND_LABELS[kind]}
            </h3>
            <ul className="divide-y divide-slate-100">
              {ofKind.map((fact) => (
                <FactRow key={fact.id} fact={fact} />
              ))}
            </ul>
          </Card>
        );
      })}
    </section>
  );
}
