import type { Analysis } from '@gapwise/shared';
import { Card } from '@/components/ui/page';
import { AnalysisRun } from './analysis-run';
import { AnalysisView, formatDate, providerLabel } from './analysis-view';
import { VerdictBadge } from './verdict-badge';

/** The latest analysis in full, older runs folded into a history. `analyses` is newest first. */
export function AnalysisSection({
  vacancyId,
  analyses,
  hasRequirements,
}: {
  vacancyId: string;
  analyses: Analysis[];
  hasRequirements: boolean;
}) {
  const [latest, ...history] = analyses;

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-medium">Fit analysis</h2>
        {hasRequirements && (
          <AnalysisRun vacancyId={vacancyId} label={latest ? 'Analyze again' : 'Analyze fit'} />
        )}
      </div>

      {!hasRequirements && (
        <p className="text-sm text-slate-500">
          Add the vacancy requirements first. The analysis compares them with your confirmed skills
          and background.
        </p>
      )}
      {hasRequirements && !latest && (
        <p className="text-sm text-slate-500">
          Compares the requirements with your confirmed skills and background. Nothing unconfirmed
          is used.
        </p>
      )}

      {latest && <AnalysisView analysis={latest} />}

      {history.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer text-slate-500">
            Earlier analyses ({history.length})
          </summary>
          <ul className="mt-2 space-y-2">
            {history.map((analysis) => (
              <li key={analysis.id} className="rounded border border-slate-200">
                <details>
                  <summary className="flex cursor-pointer flex-wrap items-center gap-2 px-3 py-2">
                    <VerdictBadge verdict={analysis.verdict} />
                    <span className="text-slate-500">
                      {formatDate(analysis.createdAt)} · {providerLabel(analysis.provider)}
                    </span>
                  </summary>
                  <div className="border-t border-slate-200 p-3">
                    <AnalysisView analysis={analysis} showMeta={false} showDetails={false} />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </details>
      )}
    </Card>
  );
}
