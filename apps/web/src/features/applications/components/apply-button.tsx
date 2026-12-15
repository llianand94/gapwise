import { Button } from '@/components/ui/button';
import { applyToVacancy } from '../actions';

export function ApplyButton({ vacancyId, label = 'Apply' }: { vacancyId: string; label?: string }) {
  return (
    <form action={applyToVacancy}>
      <input type="hidden" name="vacancyId" value={vacancyId} />
      <Button>{label}</Button>
    </form>
  );
}
