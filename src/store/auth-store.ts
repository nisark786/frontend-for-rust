"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { api } from "@/lib/api-client"
import { broadcastBusinessSwitch, broadcastLogout } from "@/lib/session-channel"

export function useLogout() {
  const queryClient = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationFn: () => api.post("/auth/logout"),
    onSettled: () => {
      broadcastLogout()
      queryClient.clear()
      router.replace("/login")
    },
  })
}

export function useSwitchBusiness() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (businessId: string) =>
      api.post("/auth/switch-business", { business_id: businessId }),
    onSuccess: (_data, businessId) => {
      broadcastBusinessSwitch(businessId)
      void queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
