const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"

class ApiError extends Error {
  constructor(
    public status: number,
    public body: { error: string },
  ) {
    super(body.error)
    this.name = "ApiError"
  }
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

  if (res.status === 401 && !path.startsWith("/auth/")) {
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
        return retry.json() as Promise<T>
      }
    }
    throw new ApiError(401, { error: "session expired" })
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "request failed" }))
    throw new ApiError(res.status, body)
  }

  return res.json() as Promise<T>
}

async function tryRefresh(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
    return res.ok
  } catch {
    return false
  }
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: "POST",
      body: body ? JSON.stringify(body) : null,
    }),
}

export { ApiError }
