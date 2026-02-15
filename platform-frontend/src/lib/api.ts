const API_URL = "http://localhost:5000";

interface ApiError {
  message: string | string[];
  statusCode: number;
}

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const error: ApiError = await res.json().catch(() => ({
      message: "Something went wrong",
      statusCode: res.status,
    }));
    const msg = Array.isArray(error.message)
      ? error.message.join(", ")
      : error.message;
    throw new Error(msg);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}
