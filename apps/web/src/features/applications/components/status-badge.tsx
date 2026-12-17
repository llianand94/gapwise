import type { ApplicationStatus } from '@gapwise/shared';
import { Badge, type BadgeTone } from '@/components/ui/badge';

export const statusTones: Record<ApplicationStatus, BadgeTone> = {
  applied: 'blue',
  interview: 'amber',
  offer: 'green',
  rejected: 'red',
  withdrawn: 'slate',
};

export function StatusBadge({ status }: { status: ApplicationStatus | null }) {
  if (!status) return <Badge tone="slate">saved</Badge>;
  return <Badge tone={statusTones[status]}>{status}</Badge>;
}
