import { updateTag } from 'next/cache';
import { API_TAG } from './http';

/** Expires every cached API read so the next render shows the change. Call from server actions only. */
export function invalidateApi() {
  updateTag(API_TAG);
}
