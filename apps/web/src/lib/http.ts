const API_URL = process.env.API_URL ?? 'http://localhost:3000';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: 'no-store', ...init });
  if (!res.ok) throw new ApiError(res.status, `API error: ${res.status} ${await res.text()}`);
  // DELETE returns an empty body
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export function json(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export function formText(formData: FormData, key: string) {
  return String(formData.get(key) ?? '').trim();
}
