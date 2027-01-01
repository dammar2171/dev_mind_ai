export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  details?: unknown;
};

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const json = (await res.json().catch(() => null)) as ApiResponse<T> | null;

  if (!res.ok || !json?.success) {
    const message = json?.message || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return json.data as T;
}
