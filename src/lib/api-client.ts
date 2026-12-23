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

// Cookie changes must be serialized across tabs on the same origin.
async function exclusive<T>(work: () => Promise<T>): Promise<T> {
  return navigator.locks ? navigator.locks.request("tracestack-auth", work) : work()
}

async function send<T>(path: string, options: RequestInit = {}): Promise<T> {
  const timeout = AbortSignal.timeout(15000)
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout
  try {
    const res = await fetch(API_URL + path, {
      ...options,
      signal,
      credentials: "include",
      cache: "no-store",
    })
    if (res.status === 204) return null as T
    const body = await res.json().catch(() => null)
    if (!res.ok || body === null) {
      throw new ApiError(
        res.status,
        typeof body?.error?.message === "string"
          ? body
          : {
              error: {
                code: "INVALID_RESPONSE",
                message: "Request failed. Please try again.",
                request_id: res.headers.get("x-request-id") ?? "",
              },
            },
      )
    }
    return body as T
  } catch (err) {
    if (err instanceof ApiError || options.signal?.aborted) throw err
    throw new ApiError(0, {
      error: {
        code: timeout.aborted ? "TIMEOUT" : "NETWORK",
        message: "Unable to reach the server. Check your connection and retry.",
        request_id: "",
      },
    })
  }
}

let refresh: Promise<void> | undefined
function recover() {
  refresh ??= exclusive(async () => {
    // A different tab may have completed recovery while waiting for the lock.
    if (navigator.locks) {
      try {
        await send("/auth/me")
        return
      } catch (err) {
        if (!(err instanceof ApiError && err.status === 401)) throw err
      }
    }
    await send("/auth/refresh", { method: "POST" })
  }).finally(() => {
    refresh = undefined
  })
  return refresh
}

export const api = {
  async get<T>(path: string, signal?: AbortSignal) {
    try {
      return await send<T>(path, { signal: signal ?? null })
    } catch (err) {
      if (!(err instanceof ApiError && err.status === 401) || signal?.aborted) throw err
      await recover()
      return send<T>(path, { signal: signal ?? null })
    }
  },
  post: <T>(path: string, body?: unknown, businessId?: string) =>
    exclusive(() =>
      send<T>(path, {
        method: "POST",
        headers: {
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
          ...(businessId ? { "X-Business-Id": businessId } : {}),
        },
        body: body === undefined ? null : JSON.stringify(body),
      }),
    ),
}
