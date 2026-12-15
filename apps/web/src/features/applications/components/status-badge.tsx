import type { ApplicationStatus } from '@gapwise/shared';
import { Badge, type BadgeTone } from '@/components/ui/badge';

const tones: Record<ApplicationStatus, BadgeTone> = {
  applied: 'blue',
  interview: 'amber',
  offer: 'green',
  rejected: 'red',
  withdrawn: 'slate',
};

export function StatusBadge({ status }: { status: ApplicationStatus | null }) {
  if (!status) return <Badge tone="slate">saved</Badge>;
  return <Badge tone={tones[status]}>{status}</Badge>;
}
