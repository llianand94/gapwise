import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/field';
import { addRequirementsAction } from '../actions';

export function RequirementForm({ vacancyId }: { vacancyId: string }) {
  return (
    <form action={addRequirementsAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="vacancyId" value={vacancyId} />
      <Input
        compact
        name="names"
        placeholder="TypeScript, NestJS, PostgreSQL"
        required
        className="flex-1"
      />
      <Button>Add</Button>
    </form>
  );
}
