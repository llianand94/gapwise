import type { CoverLetter } from '@gapwise/shared';
import { Button } from '@/components/ui/button';
import { Card, CurrentLabel, historyClass } from '@/components/ui/page';
import { removeCoverLetter } from '../actions';
import { formatDate, providerLabel } from '@/features/analyses/components/analysis-view';
import { LetterBlock } from './letter-block';
import { CoverLetterRun } from './cover-letter-run';

/** The latest letter in full, older drafts folded into a history. `letters` is newest first. */
export function CoverLetterSection({
  vacancyId,
  letters,
  hasAnalysis,
  latestAnalysisAt,
}: {
  vacancyId: string;
  letters: CoverLetter[];
  /** A letter is drafted from the latest fit analysis, so it needs one. */
  hasAnalysis: boolean;
  /** When the latest fit analysis was run, to flag a letter drafted from an older one. */
  latestAnalysisAt: string | null;
}) {
  const [latest, ...history] = letters;
  const analysisIsNewer =
    latestAnalysisAt !== null &&
    (!latest || new Date(latestAnalysisAt).getTime() > new Date(latest.createdAt).getTime());

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-medium">Cover letter</h2>
        {hasAnalysis && (
          <CoverLetterRun
            vacancyId={vacancyId}
            label={latest ? 'Draft again' : 'Draft cover letter'}
          />
        )}
      </div>

      {!hasAnalysis && (
        <p className="text-sm text-slate-500">
          Run the fit analysis first. The letter is drafted from its result and your confirmed
          skills and background only.
        </p>
      )}
      {hasAnalysis && !latest && (
        <p className="text-sm text-slate-500">
          Drafts a short letter from the latest analysis. Every claim in it cites a confirmed entry.
        </p>
      )}

      {analysisIsNewer && (
        <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-inset ring-amber-200">
          A newer analysis exists. Draft again to use it.
        </p>
      )}

      {latest && (
        <div className="space-y-3">
          <CurrentLabel />
          <LetterBlock letter={latest} />

          <details className="text-sm">
            <summary className="cursor-pointer text-slate-500">
              Sources ({latest.claims.length})
            </summary>
            <ul className="mt-2 space-y-2">
              {latest.claims.map((claim, i) => (
                <li key={i}>
                  <span>{claim.text}</span>
                  <span className="text-slate-500">
                    {' '}
                    · {claim.evidence.map((e) => e.label).join(', ')}
                  </span>
                </li>
              ))}
            </ul>
          </details>

          <p className="text-sm text-slate-600">
            <span className="font-medium">Not covered (not mentioned in the letter):</span>{' '}
            {latest.gaps.length > 0 ? latest.gaps.join(', ') : 'none'}
          </p>

          <form action={removeCoverLetter} className="text-right">
            <input type="hidden" name="id" value={latest.id} />
            <Button variant="danger">Delete</Button>
          </form>
        </div>
      )}

      {history.length > 0 && (
        <details className={historyClass}>
          <summary className="cursor-pointer text-slate-500">
            Earlier drafts ({history.length})
          </summary>
          <ul className="mt-3 space-y-2">
            {history.map((letter) => (
              <li key={letter.id} className="rounded-lg border border-slate-200 bg-white">
                <details>
                  <summary className="cursor-pointer px-3 py-2 text-slate-500">
                    {formatDate(letter.createdAt)} · {providerLabel(letter.provider)}
                  </summary>
                  <div className="border-t border-slate-200 p-3">
                    <LetterBlock letter={letter} showMeta={false} />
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
