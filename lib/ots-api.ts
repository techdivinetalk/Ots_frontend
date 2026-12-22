const defaultApiBaseUrl = "https://ots-backend-5uw0.onrender.com/api/v1";

export const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || defaultApiBaseUrl
).replace(/\/+$/, "");

export type ApiEnvelope<T> = { data: T };

export async function getApiData<T>(path: string): Promise<T> {
  let response: Response;
  for (let attempt = 0; ; attempt += 1) {
    response = await fetch(`${apiBaseUrl}/${path.replace(/^\/+/, "")}`, {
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
