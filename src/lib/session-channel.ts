import type { QueryClient } from "@tanstack/react-query"

type SessionMessage = { type: "logout" } | { type: "business_switch"; businessId: string }

const channel =
  typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("tracestack_session") : null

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
      void queryClient.invalidateQueries({ queryKey: ["session"] })
    }
  }

  channel.addEventListener("message", handler)
  return () => channel.removeEventListener("message", handler)
}
