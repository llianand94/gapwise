import type { Analysis } from '@gapwise/shared';
import { Card, CurrentLabel, historyClass } from '@/components/ui/page';
import { AnalysisRun } from './analysis-run';
import { AnalysisView, formatDate, providerLabel } from './analysis-view';
import { VerdictBadge } from './verdict-badge';

const normalize = (name: string) => name.trim().toLowerCase();

/** An analysis is outdated once the vacancy's requirements are no longer the ones it covered. */
function isOutdated(analysis: Analysis, requirementNames: string[]) {
  const analysed = new Set(analysis.requirements.map((r) => normalize(r.requirement)));
  const current = new Set(requirementNames.map(normalize));
  return analysed.size !== current.size || [...current].some((name) => !analysed.has(name));
}

/** The latest analysis in full, older runs folded into a history. `analyses` is newest first. */
export function AnalysisSection({
  vacancyId,
  analyses,
  requirementNames,
}: {
  vacancyId: string;
  analyses: Analysis[];
  /** Current requirement names; compared with the ones the latest analysis was run on. */
  requirementNames: string[];
}) {
  const [latest, ...history] = analyses;
  const hasRequirements = requirementNames.length > 0;
  const outdated = latest ? isOutdated(latest, requirementNames) : false;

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

      {outdated && (
        <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-inset ring-amber-200">
          The requirements changed after this analysis. Run it again to get an up-to-date result.
        </p>
      )}

      {latest && (
        <div className="space-y-2">
          <CurrentLabel />
          <AnalysisView analysis={latest} showChips={false} />
        </div>
      )}

      {history.length > 0 && (
        <details className={historyClass}>
          <summary className="cursor-pointer text-slate-500">
            Earlier analyses ({history.length})
          </summary>
          <ul className="mt-3 space-y-2">
            {history.map((analysis) => (
              <li key={analysis.id} className="rounded-lg border border-slate-200 bg-white">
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
