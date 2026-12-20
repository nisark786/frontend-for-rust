"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { api } from "@/lib/api-client"
import {
  broadcastBusinessSwitch,
  broadcastLogout,
  clearBusinessData,
  resetSession,
} from "@/lib/session-channel"
import type { MeResponse } from "@/types/auth"

export function useLogout() {
  const queryClient = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationFn: () => api.post("/auth/logout"),
    networkMode: "always",
    onMutate: async () => {
      await queryClient.cancelQueries()
      clearBusinessData(queryClient)
    },
    onSuccess: () => {
      broadcastLogout()
      queryClient.clear()
      router.replace("/login")
    },
  })
}

export function useSwitchBusiness() {
  const queryClient = useQueryClient()
  return useMutation({
    networkMode: "always",
    mutationKey: ["switch"],
    mutationFn: async ({ businessId, from }: { businessId: string; from: string }) => {
      const active = await api.get<MeResponse>("/auth/me")
      if (active.business_id !== from)
        throw new Error("Business changed in another tab. Please try again.")
      return api.post("/auth/switch-business", { business_id: businessId }, from)
    },
    onMutate: async () => {
      await queryClient.cancelQueries()
      clearBusinessData(queryClient)
    },
    onSettled: () => resetSession(queryClient),
    onSuccess: (_data, { businessId }) => {
      broadcastBusinessSwitch(businessId)
    },
  })
}
