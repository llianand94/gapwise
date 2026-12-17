'use client';

import { useState } from 'react';

/**
 * Wraps a server action used as a form action so a failure shows next to the form instead of
 * crashing the page; `onDone` runs only after a successful save.
 */
export function useSubmit(run: (formData: FormData) => Promise<unknown>, onDone?: () => void) {
  const [error, setError] = useState<string | null>(null);

  async function submit(formData: FormData) {
    setError(null);
    try {
      await run(formData);
    } catch {
      setError('Could not save, check the values and try again.');
      return;
    }
    onDone?.();
  }

  return { submit, error };
}
