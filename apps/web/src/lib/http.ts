const API_URL = process.env.API_URL ?? 'http://localhost:3000';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  /** Any JSON-serialisable value, it is stringified here. */
  body?: unknown;
};

export async function apiFetch<T>(path: string, { body, headers, ...init }: RequestOptions = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    cache: 'no-store',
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
