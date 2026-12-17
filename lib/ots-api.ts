const defaultApiBaseUrl = "http://localhost:8000/api/v1";

export const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || defaultApiBaseUrl
).replace(/\/+$/, "");

export type ApiEnvelope<T> = { data: T };

export async function getApiData<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}/${path.replace(/^\/+/, "")}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }

  const result = (await response.json()) as ApiEnvelope<T>;
  return result.data;
}
