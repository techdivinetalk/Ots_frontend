const defaultApiBaseUrl = "https://ots-backend-5uw0.onrender.com/api/v1";

export const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || defaultApiBaseUrl
).replace(/\/+$/, "");

export type ApiEnvelope<T> = { data: T };

// Share in-flight requests so repeated effects (including React Strict Mode's
// development remount) do not send the same GET request twice.
const pendingRequests = new Map<string, Promise<unknown>>();

export async function getApiData<T>(path: string): Promise<T> {
  const url = `${apiBaseUrl}/${path.replace(/^\/+/, "")}`;
  const pending = pendingRequests.get(url);
  if (pending) return pending as Promise<T>;

  const request = fetchApiData<T>(url);
  pendingRequests.set(url, request);
  try {
    return await request;
  } finally {
    if (pendingRequests.get(url) === request) pendingRequests.delete(url);
  }
}

async function fetchApiData<T>(url: string): Promise<T> {
  let response: Response;
  for (let attempt = 0; ; attempt += 1) {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
    });

    if (response.ok) break;
    if (response.status < 500 || attempt >= 1) {
      throw new Error(`API request failed (${response.status})`);
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  const result = (await response.json()) as ApiEnvelope<T>;
  return result.data;
}
