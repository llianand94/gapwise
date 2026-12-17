'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

/** The last line of defence: any error thrown while rendering or in a form action lands here. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-4">
      <h2 className="text-lg font-medium text-red-800">Something went wrong</h2>
      <p className="text-sm text-red-700">
        The action did not go through. Check that the API is running, then try again.
      </p>
      <Button variant="primary" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
