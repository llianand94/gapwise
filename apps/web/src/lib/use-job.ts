'use client';

import type { JobErrorCode, JobKind } from '@gapwise/shared';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { pollJobAction, startJobAction } from './jobs-actions';

const POLL_MS = 1500;
const TIMEOUT_MS = 2 * 60 * 1000;

interface Options {
  /** Shown when the job is rejected as a bad request (a precondition is missing). */
  badRequest: string;
  /** Shown for any other failure. */
  failed: string;
  /** Called with the job result when it is done. */
  onDone?: (result: unknown) => void;
  /** Re-render the server components after a job that changed stored data. Default true. */
  refresh?: boolean;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Starts an AI job and polls it until it ends, for the busy state of a button:
 * `run()` resolves when the job is done, failed or the wait timed out; `error` is the message.
 */
export function useJob(vacancyId: string, kind: JobKind, options: Options) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const alive = useRef(true);
  const latest = useRef(options);
  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  function messageFor(code: JobErrorCode | null) {
    if (code === 'quota') {
      return 'The AI limit is used up for now, try again in a few minutes or tomorrow.';
    }
    if (code === 'no-provider') return 'No AI provider is configured.';
    if (code === 'bad-request') return latest.current.badRequest;
    return latest.current.failed;
  }

  async function run() {
    setError(null);
    setPending(true);
    try {
      const started = await startJobAction(vacancyId, kind);
      if ('errorCode' in started) return setError(messageFor(started.errorCode));

      const deadline = Date.now() + TIMEOUT_MS;
      while (alive.current) {
        if (Date.now() > deadline) {
          return setError('This is taking too long, check back in a minute and try again.');
        }
        await sleep(POLL_MS);
        const job = await pollJobAction(started.id, vacancyId, kind);
        if (job.status === 'failed') return setError(messageFor(job.errorCode));
        if (job.status === 'done') {
          latest.current.onDone?.(job.result);
          if (latest.current.refresh !== false) router.refresh();
          return;
        }
      }
    } catch {
      setError(latest.current.failed);
    } finally {
      if (alive.current) setPending(false);
    }
  }

  return { run, pending, error };
}
