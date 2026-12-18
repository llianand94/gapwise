import { Button, ButtonLink } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/field';
import { addVacancy } from '../actions';

export function VacancyForm() {
  return (
    <form action={addVacancy} className="space-y-3">
      <Textarea
        name="description"
        placeholder="Paste the vacancy text"
        required
        rows={14}
        autoFocus
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="title" placeholder="Title" required />
        <Input name="company" placeholder="Company" required />
      </div>
      <Input name="url" type="url" placeholder="Link to the posting (optional)" />
      <div className="flex justify-end gap-2">
        <ButtonLink href="/" size="md">
          Cancel
        </ButtonLink>
        <Button variant="primary">Save</Button>
      </div>
    </form>
  );
}
