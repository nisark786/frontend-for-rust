import { useQuery } from "@tanstack/react-query"

import { api } from "@/lib/api-client"
import type { MeResponse } from "@/types/auth"

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: () => api.get<MeResponse>("/auth/me"),
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
