import type { QueryClient } from "@tanstack/react-query"

type SessionMessage = { type: "logout" } | { type: "business_switch"; businessId: string }

const channel =
  typeof window !== "undefined" && typeof BroadcastChannel !== "undefined"
    ? new BroadcastChannel("tracestack_session")
    : null

export function broadcastLogout() {
  channel?.postMessage({ type: "logout" } satisfies SessionMessage)
}

export function broadcastBusinessSwitch(businessId: string) {
  channel?.postMessage({ type: "business_switch", businessId } satisfies SessionMessage)
}

export function listenSessionChannel(queryClient: QueryClient, onLogout: () => void): () => void {
  if (!channel) return () => {}

  const handler = (evt: MessageEvent<SessionMessage>) => {
    if (evt.data.type === "logout") {
      queryClient.clear()
      onLogout()
    } else if (evt.data.type === "business_switch") {
      void resetSession(queryClient)
    }
  }

  channel.addEventListener("message", handler)
  return () => channel.removeEventListener("message", handler)
}

export function clearBusinessData(client: QueryClient) {
  client.removeQueries({ predicate: (q) => q.queryKey[0] !== "session" })
}

export async function resetSession(client: QueryClient) {
  await client.cancelQueries()
  clearBusinessData(client)
  await client.resetQueries({ queryKey: ["session"] })
}
