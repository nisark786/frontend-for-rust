"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { useSession } from "@/hooks/use-session"
import { ApiError } from "@/lib/api-client"

import { AppShellSkeleton } from "./app-shell-skeleton"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { status, error } = useSession()

  useEffect(() => {
    if (status === "error" && error instanceof ApiError && error.status === 401) {
      router.replace("/login")
    }
  }, [status, error, router])

  if (status === "pending") {
    return <AppShellSkeleton />
  }

  if (status === "error") {
    if (error instanceof ApiError && error.status === 401) {
      return null
    }
    // Network error or server error — show skeleton while redirecting is not appropriate;
    // let the page render (session data may be stale but we don't redirect on network failures)
    return <AppShellSkeleton />
  }

  return <>{children}</>
}
