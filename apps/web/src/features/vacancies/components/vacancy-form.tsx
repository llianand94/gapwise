import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/field';
import { addVacancy } from '../actions';

export function VacancyForm() {
  return (
    <form action={addVacancy} className="space-y-3">
      <h2 className="text-lg font-medium">Add vacancy</h2>
      <Input name="title" placeholder="Title" required />
      <Input name="company" placeholder="Company" required />
      <Input name="url" type="url" placeholder="Link (optional)" />
      <Textarea name="description" placeholder="Paste the vacancy text" required rows={6} />
      <Button variant="primary">Save</Button>
    </form>
  );
}
