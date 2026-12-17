import type { Analysis } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { removeAnalysis } from '../actions';
import { VerdictBadge } from './verdict-badge';

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
}

export function providerLabel(provider: Analysis['provider']) {
  return provider === 'rules' ? 'rules, no AI' : provider;
}

/** The evidence is worth showing only when it is named differently from the requirement. */
const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** One analysis in full: summary, every requirement with its evidence, highlights. */
export function AnalysisView({
  analysis,
  showMeta = true,
  showDetails = true,
  showChips = true,
}: {
  analysis: Analysis;
  /** Verdict, date and provider; off where the surrounding heading already shows them. */
  showMeta?: boolean;
  /** The per-requirement list behind the chips; off in the history, where chips are enough. */
  showDetails?: boolean;
  /** Covered/gap chips; off for the latest analysis, where the requirements list shows them. */
  showChips?: boolean;
}) {
  return (
    <div className="space-y-3">
      {showMeta && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <VerdictBadge verdict={analysis.verdict} />
          <span>{formatDate(analysis.createdAt)}</span>
          <span>· {providerLabel(analysis.provider)}</span>
        </div>
      )}

      {analysis.summary && <p className="text-sm">{analysis.summary}</p>}

      {showChips && (
        <div className="flex flex-wrap gap-1.5">
          {analysis.requirements.map((r) => (
            <span
              key={r.requirement}
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                r.covered
                  ? 'bg-green-50 text-green-700 ring-green-200'
                  : 'bg-red-50 text-red-700 ring-red-200'
              }`}
            >
              {r.covered ? '✓' : '✗'} {r.requirement}
            </span>
          ))}
        </div>
      )}

      {showDetails && (
        <details className="text-sm">
          <summary className="cursor-pointer text-slate-500">
            Details per requirement ({analysis.requirements.length})
          </summary>
          <ul className="mt-1 divide-y divide-slate-100">
            {analysis.requirements.map((r) => (
              <li key={r.requirement} className="flex gap-2 py-1.5">
                <span className={r.covered ? 'text-green-600' : 'text-red-600'}>
                  {r.covered ? '✓' : '✗'}
                </span>
                <div>
                  <span className="font-medium">{r.requirement}</span>
                  {r.evidence && !sameName(r.evidence.label, r.requirement) && (
                    <span className="text-slate-500"> · {r.evidence.label}</span>
                  )}
                  {r.note && <p className="text-xs text-slate-500">{r.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}

      {analysis.highlights.length > 0 && (
        <div>
          <h3 className="text-sm font-medium">Worth emphasizing</h3>
          <ul className="mt-1 list-inside list-disc text-sm text-slate-600">
            {analysis.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      <form action={removeAnalysis} className="text-right">
        <input type="hidden" name="id" value={analysis.id} />
        <input type="hidden" name="vacancyId" value={analysis.vacancyId} />
        <Button variant="danger">Delete</Button>
      </form>
    </div>
  );
}
