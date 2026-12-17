import { updateTag } from 'next/cache';

/** Expires the cached API reads under these tags (see `cacheTag`). Call from server actions only. */
export function invalidateApi(...tags: string[]) {
  for (const tag of tags) updateTag(tag);
}
