import { Suspense } from 'react';
import { getVacancies } from '@/lib/api';
import { addVacancy } from './actions';

const field = 'w-full rounded border border-zinc-300 bg-transparent px-3 py-2';

async function VacancyList() {
  const vacancies = await getVacancies();

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-medium">Vacancies ({vacancies.length})</h2>
      {vacancies.length === 0 && <p className="text-zinc-500">No vacancies yet.</p>}
      <ul className="space-y-2">
        {vacancies.map((v) => (
          <li key={v.id} className="rounded border border-zinc-300 p-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-medium">
                {v.title} <span className="text-zinc-500">· {v.company}</span>
              </span>
              <span className="text-sm text-zinc-500">{v.status}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-8">
      <h1 className="text-2xl font-semibold">Gapwise</h1>

      <form action={addVacancy} className="space-y-3">
        <h2 className="text-lg font-medium">Add vacancy</h2>
        <input name="title" placeholder="Title" required className={field} />
        <input name="company" placeholder="Company" required className={field} />
        <input name="url" type="url" placeholder="Link (optional)" className={field} />
        <textarea
          name="description"
          placeholder="Paste the vacancy text"
          required
          rows={6}
          className={field}
        />
        <button className="rounded bg-foreground px-4 py-2 text-background">Save</button>
      </form>

      <Suspense fallback={<p className="text-zinc-500">Loading...</p>}>
        <VacancyList />
      </Suspense>
    </main>
  );
}
