import type { CoverLetter } from '@gapwise/shared';
import { formatDate, providerLabel } from '@/features/analyses/components/analysis-view';
import { CopyButton } from './copy-button';

/** The letter as a code-snippet style panel: a header with the date and Copy, then the text. */
export function LetterBlock({
  letter,
  showMeta = true,
}: {
  letter: CoverLetter;
  /** Off in the history, where the surrounding summary already shows date and provider. */
  showMeta?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-lg bg-slate-900 text-slate-100">
      <div className="flex items-center justify-between gap-2 bg-slate-800 px-4 py-2 text-xs text-slate-400">
        <span>
          {showMeta && `${formatDate(letter.createdAt)} · ${providerLabel(letter.provider)}`}
        </span>
        <CopyButton text={letter.text} />
      </div>
      <div className="space-y-3 px-4 py-4 text-sm leading-6">
        {letter.text.split('\n\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
