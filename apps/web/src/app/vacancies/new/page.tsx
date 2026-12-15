import type { Metadata } from 'next';
import { Card, PageHeader } from '@/components/ui/page';
import { VacancyForm } from '@/features/vacancies/components/vacancy-form';

export const metadata: Metadata = { title: 'Add vacancy' };

export default function NewVacancyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Add vacancy"
        description="Paste the posting. Requirements can be extracted on the next page."
      />
      <Card>
        <VacancyForm />
      </Card>
    </div>
  );
}
