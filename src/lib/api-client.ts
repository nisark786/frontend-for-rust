const API_URL = process.env.NEXT_PUBLIC_API_URL ?? ""

export interface ApiErrorBody {
  error: {
    code: string
    message: string
    request_id: string
    fields?: Record<string, string[]>
  }
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public body: ApiErrorBody,
  ) {
    super(body.error.message)
    this.name = "ApiError"
  }
}

// Paths that must NOT trigger an automatic refresh retry on 401.
// /auth/me is intentionally omitted so an expired access token causes
// one transparent refresh attempt before returning to the caller.
const NO_REFRESH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/select-business",
  "/auth/logout",
]

let refreshPromise: Promise<boolean> | null = null

async function tryRefresh(): Promise<boolean> {
  if (refreshPromise) return refreshPromise
  refreshPromise = fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      refreshPromise = null
    })
  return refreshPromise
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_URL}${path}`

  const res = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  })

  if (res.status === 401 && !NO_REFRESH_PATHS.some((p) => path.startsWith(p))) {
    const refreshed = await tryRefresh()
    if (refreshed) {
      const retry = await fetch(url, {
        ...options,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      })
      if (retry.ok) {
        if (retry.status === 204) return null as T
        return retry.json() as Promise<T>
      }
    }
    throw new ApiError(401, {
      error: { code: "TOKEN_EXPIRED", message: "Session expired", request_id: "" },
    })
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => ({
      error: { code: "INTERNAL_ERROR", message: "Request failed", request_id: "" },
    }))) as ApiErrorBody
    throw new ApiError(res.status, body)
  }

  if (res.status === 204) return null as T
  return res.json() as Promise<T>
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: "POST",
      body: body !== undefined ? JSON.stringify(body) : null,
    }),
}
