import { afterEach, expect, it, vi } from "vitest"

import { api } from "./api-client"

function mock(...statuses: number[]) {
  const fn = vi.fn(async () => {
    const status = statuses.shift()
    if (!status) throw new TypeError("offline")
    return Response.json(
      status === 200
        ? { ok: true }
        : { error: { code: "TEST", message: "failed", request_id: "id" } },
      { status },
    )
  })
  vi.stubGlobal("fetch", fn)
  return fn
}
afterEach(() => vi.unstubAllGlobals())
it.each([[401, 503], [401, 0], [401, 200, 403], [401, 200, 500], [401, 200, 401], [503]])(
  "preserves failure %j",
  async (...statuses) => {
    const fn = mock(...statuses)
    await expect(api.get("/auth/me")).rejects.toMatchObject({ status: statuses.at(-1) })
    expect(fn).toHaveBeenCalledTimes(statuses.length)
  },
)
it("shares an in-flight refresh", async () => {
  const fn = mock(401, 401, 200, 200, 200)
  await Promise.all([api.get("/auth/me"), api.get("/auth/me")])
  expect(fn).toHaveBeenCalledTimes(5)
  expect(fn).toHaveBeenNthCalledWith(
    3,
    expect.stringContaining("/auth/refresh"),
    expect.objectContaining({ credentials: "include" }),
  )
})
it("never automatically replays writes", async () => {
  const fn = mock(401)
  await expect(api.post("/auth/switch-business")).rejects.toMatchObject({ status: 401 })
  expect(fn).toHaveBeenCalledTimes(1)
})
