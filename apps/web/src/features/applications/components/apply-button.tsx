import { Button } from '@/components/ui/button';
import { applyToVacancy } from '../actions';

export function ApplyButton({ vacancyId }: { vacancyId: string }) {
  return (
    <form action={applyToVacancy}>
      <input type="hidden" name="vacancyId" value={vacancyId} />
      <Button>Apply</Button>
    </form>
  );
}
