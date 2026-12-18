'use server';

import type { Job, JobErrorCode, JobKind } from '@gapwise/shared';
import { invalidateApi } from './cache';
import { ApiError, cacheTag } from './http';
import { enqueueJob, getJob } from './jobs-api';

export type StartJobResult = { id: string } | { errorCode: JobErrorCode };

export interface PollJobResult {
  status: Job['status'];
  result: unknown;
  errorCode: JobErrorCode | null;
}

/** Queues an AI job; a precondition failure (400, 404) comes back at once as an error code. */
export async function startJobAction(vacancyId: string, kind: JobKind): Promise<StartJobResult> {
  try {
    const { id } = await enqueueJob(vacancyId, kind);
    return { id };
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) return { errorCode: 'bad-request' };
    if (error instanceof ApiError && error.status === 404) return { errorCode: 'not-found' };
    return { errorCode: 'failed' };
  }
}

/** One poll. A finished job that changed stored data expires the vacancy's cached reads. */
export async function pollJobAction(
  id: string,
  vacancyId: string,
  kind: JobKind,
): Promise<PollJobResult> {
  try {
    const job = await getJob(id);
    if (job.status === 'done' && kind !== 'extract-requirements') {
      invalidateApi(cacheTag.vacancy(vacancyId));
    }
    return { status: job.status, result: job.result, errorCode: job.errorCode };
  } catch {
    // a hiccup (cold start, network) should not end the wait: the client retries until its deadline
    return { status: 'running', result: null, errorCode: null };
  }
}
