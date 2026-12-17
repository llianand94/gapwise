const API_URL = process.env.API_URL ?? 'http://localhost:3000';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Tag on every cached GET; server actions expire it with `invalidateApi` after a change. */
export const API_TAG = 'api';
/** How long a cached GET may be served before it is refreshed in the background. */
const CACHE_SECONDS = 60;

type RequestOptions = Omit<RequestInit, 'body'> & {
  /** Any JSON-serialisable value, it is stringified here. */
  body?: unknown;
  /** Reuse the response from Next's data cache (GET reads only). Default: always fetch. */
  cached?: boolean;
};

export async function apiFetch<T>(
  path: string,
  { body, headers, cached, ...init }: RequestOptions = {},
) {
  const res = await fetch(`${API_URL}${path}`, {
    ...(cached
      ? { next: { revalidate: CACHE_SECONDS, tags: [API_TAG] } }
      : { cache: 'no-store' as const }),
    ...init,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    headers: { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
  });
  if (!res.ok) throw new ApiError(res.status, `API error: ${res.status} ${await res.text()}`);
  // DELETE
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export function formText(formData: FormData, key: string) {
  return String(formData.get(key) ?? '').trim();
}
