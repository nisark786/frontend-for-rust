import { QueryClient } from "@tanstack/react-query"
import { expect, it } from "vitest"

import { resetSession } from "./session-channel"

it("cancels old requests and drops scoped data during a session change", async () => {
  const client = new QueryClient()
  client.setQueryData(["session"], { business_id: "old" })
  client.setQueryData(["stock", "old"], ["private"])
  let aborted = false
  const pending = client.fetchQuery({
    queryKey: ["orders", "old"],
    queryFn: ({ signal }) =>
      new Promise<void>((resolve) => {
        signal.addEventListener("abort", () => {
          aborted = true
          resolve()
        })
      }),
  })
  const cancelled = expect(pending).rejects.toBeDefined()
  await resetSession(client)
  await cancelled
  expect(aborted).toBe(true)
  expect(client.getQueryData(["session"])).toBeUndefined()
  expect(client.getQueryState(["stock", "old"])).toBeUndefined()
  expect(client.getQueryState(["orders", "old"])).toBeUndefined()
  client.clear()
})
