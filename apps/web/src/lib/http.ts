const API_URL = process.env.API_URL ?? 'http://localhost:3000';
// Shared secret the API expects in x-api-key. Server-side only: never expose it with NEXT_PUBLIC_.
const API_KEY = process.env.API_KEY;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/**
 * Cache tags for API reads. A page that reads several resources depends on all their tags, so a
 * server action only needs to expire the tags of what it changed (`invalidateApi`).
 */
export const cacheTag = {
  /** The vacancy list. */
  vacancies: 'vacancies',
  /** Skills and facts. Requirements carry it too: their `matched` flag comes from the skills. */
  profile: 'profile',
  /** One vacancy and everything under it: requirements, analyses, letters, applications. */
  vacancy: (id: string) => `vacancy:${id}`,
};
/** How long a cached GET may be served before it is refreshed in the background. */
const CACHE_SECONDS = 60;

type RequestOptions = Omit<RequestInit, 'body'> & {
  /** Any JSON-serialisable value, it is stringified here. */
  body?: unknown;
  /** Reuse the response from Next's data cache under these tags (GET reads only). Default: always fetch. */
  tags?: string[];
};

export async function apiFetch<T>(
  path: string,
  { body, headers, tags, ...init }: RequestOptions = {},
) {
  const res = await fetch(`${API_URL}${path}`, {
    ...(tags ? { next: { revalidate: CACHE_SECONDS, tags } } : { cache: 'no-store' as const }),
    ...init,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    headers: {
      ...(API_KEY ? { 'x-api-key': API_KEY } : {}),
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
      ...headers,
    },
  });
  if (!res.ok) throw new ApiError(res.status, `API error: ${res.status} ${await res.text()}`);
  // DELETE
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export function formText(formData: FormData, key: string) {
  return String(formData.get(key) ?? '').trim();
}
