'use client';

import { useState } from 'react';

const SAVE_FAILED = 'Could not save, check the values and try again.';

/**
 * Wraps a server action used as a form action so a failure shows next to the form instead of
 * crashing the page; `onDone` runs only after a successful run. `failed` is the inline message,
 * `pending` is true while the action runs, so the submit button can be disabled.
 */
export function useSubmit(
  run: (formData: FormData) => Promise<unknown>,
  onDone?: () => void,
  failed: string = SAVE_FAILED,
) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(formData: FormData) {
    setError(null);
    setPending(true);
    try {
      await run(formData);
    } catch {
      // the error itself is not shown: server actions must not leak API details to the client
      setError(failed);
      setPending(false);
      return;
    }
    setPending(false);
    onDone?.();
  }

  return { submit, error, pending };
}
