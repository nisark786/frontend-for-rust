"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { useSession } from "@/hooks/use-session"
import { ApiError } from "@/lib/api-client"
import { useLogout } from "@/store/auth-store"

import { AppShellSkeleton } from "./app-shell-skeleton"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const logout = useLogout()
  const { status, error, refetch, isFetching } = useSession()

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
    return (
      <main className="mx-auto max-w-lg p-8">
        <p role="alert">
          {error instanceof ApiError ? error.message : "Unable to check your session."}
        </p>
        <button disabled={isFetching} onClick={() => void refetch()}>
          Retry
        </button>
        <button className="ml-4" disabled={logout.isPending} onClick={() => logout.mutate()}>
          {logout.isError ? "Retry sign out" : "Sign out"}
        </button>
      </main>
    )
  }

  return <>{children}</>
}
