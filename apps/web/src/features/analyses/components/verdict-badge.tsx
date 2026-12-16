import type { AnalysisVerdict } from '@gapwise/shared';
import { Badge, type BadgeTone } from '@/components/ui/badge';

const tones: Record<AnalysisVerdict, BadgeTone> = {
  strong: 'green',
  partial: 'amber',
  weak: 'red',
};

export function VerdictBadge({ verdict }: { verdict: AnalysisVerdict }) {
  return <Badge tone={tones[verdict]}>{verdict} fit</Badge>;
}
