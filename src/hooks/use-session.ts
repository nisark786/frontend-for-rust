import { useQuery } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { api } from "@/lib/api-client"
import type { MeResponse } from "@/types/auth"

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: ({ signal }) => api.get<MeResponse>("/auth/me", signal),
    staleTime: 15000,
    gcTime: 5 * 60 * 1000,
    retry: false,
    networkMode: "always",
    refetchOnReconnect: "always",
    refetchOnWindowFocus: "always",
    refetchOnMount: true,
  })
}

export function useRedirectAuthenticated() {
  const router = useRouter()
  const { isSuccess } = useSession()
  useEffect(() => {
    if (isSuccess) router.replace("/dashboard")
  }, [isSuccess, router])
}
