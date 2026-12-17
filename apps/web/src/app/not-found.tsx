import { ButtonLink } from '@/components/ui/button';

/** Shown for unknown URLs and wherever notFound() is called, e.g. a vacancy that does not exist. */
export default function NotFound() {
  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-accent-text">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-slate-500">
        It may have been deleted, or the link is wrong. Vacancies live on the main page.
      </p>
      <ButtonLink href="/" variant="primary">
        ← All vacancies
      </ButtonLink>
    </div>
  );
}
