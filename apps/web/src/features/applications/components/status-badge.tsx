import type { ApplicationStatus } from '@gapwise/shared';

const styles: Record<ApplicationStatus, string> = {
  applied: 'bg-blue-100 text-blue-800',
  interview: 'bg-amber-100 text-amber-800',
  offer: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  withdrawn: 'bg-zinc-100 text-zinc-600',
};

export function StatusBadge({ status }: { status: ApplicationStatus | null }) {
  if (!status) {
    return (
      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">saved</span>
    );
  }
  return <span className={`rounded-full px-2 py-0.5 text-xs ${styles[status]}`}>{status}</span>;
}
