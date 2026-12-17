'use client';

import { useEffect, useState } from 'react';

/** Copies only the given text (the letter itself, without citations). Styled for the dark letter header. */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded px-2 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
    >
      {copied ? 'Copied ✓' : 'Copy'}
    </button>
  );
}
