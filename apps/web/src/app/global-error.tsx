'use client';

import './globals.css';
import { useEffect } from 'react';

/**
 * Replaces the root layout when the layout itself crashes, so it renders its own document.
 * Global styles are imported here because the root layout is gone; the theme is light only.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="w-full max-w-md space-y-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-2xl font-bold tracking-tight text-accent-text">Gapwise</p>
          <h1 className="text-lg font-medium text-red-800">Something went wrong</h1>
          <p className="text-sm text-red-700">
            The page could not load. Check that the API is running, then try again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex items-center justify-center rounded bg-accent px-4 py-2 text-white hover:bg-accent-hover"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
