'use client';

import type { CoverLetter } from '@gapwise/shared';
import { useState } from 'react';
import { CopyButton } from './copy-button';

const chipClass = {
  skill: 'bg-indigo-400/20 text-indigo-200',
  fact: 'bg-emerald-400/20 text-emerald-200',
};

/**
 * The letter as a code-snippet style panel: a header with Copy, then the text. The Sources
 * switch shows, under each paragraph, the confirmed entries that back it (all claims grouped into it).
 * `meta` (date and provider) is formatted by the server so it does not depend on the browser.
 */
export function LetterBlock({ letter, meta }: { letter: CoverLetter; meta: string | null }) {
  const [showSources, setShowSources] = useState(false);

  // a paragraph holds one or more claims (related claims are grouped); intro and closing have none
  const evidenceOf = (paragraph: string) => {
    const found = letter.claims
      .filter((claim) => paragraph.includes(claim.text.trim()))
      .flatMap((claim) => claim.evidence);
    return found.filter((e, i) => found.findIndex((o) => o.type === e.type && o.id === e.id) === i);
  };

  return (
    <div className="overflow-hidden rounded-lg bg-slate-900 text-slate-100">
      <div className="flex items-center justify-between gap-2 bg-slate-800 px-4 py-2 text-xs text-slate-400">
        <span>{meta}</span>
        <div className="flex items-center gap-1">
          {letter.claims.length > 0 && (
            <button
              type="button"
              aria-pressed={showSources}
              onClick={() => setShowSources(!showSources)}
              className="flex items-center gap-2 rounded px-2 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <span
                className={`flex h-4 w-7 items-center rounded-full px-0.5 ${
                  showSources ? 'bg-accent' : 'bg-slate-600'
                }`}
              >
                <span
                  className={`size-3 rounded-full bg-white transition-transform ${
                    showSources ? 'translate-x-3' : ''
                  }`}
                />
              </span>
              Sources
            </button>
          )}
          <CopyButton text={letter.text} />
        </div>
      </div>
      <div className="space-y-4 px-4 py-4 text-sm leading-6">
        {letter.text.split('\n\n').map((paragraph, i) => {
          const evidence = showSources ? evidenceOf(paragraph) : [];
          return (
            <div key={i} className="space-y-1.5">
              <p>{paragraph}</p>
              {evidence.length > 0 && (
                <ul className="flex flex-wrap gap-1.5">
                  {evidence.map((e) => (
                    <li
                      key={`${e.type}:${e.id}`}
                      className={`rounded-full px-2 py-0.5 text-xs ${chipClass[e.type]}`}
                    >
                      {e.type} · {e.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
