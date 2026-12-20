"use client"

import { useIsMutating, useQueryClient } from "@tanstack/react-query"
import { ChevronDown, LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { AuthGuard } from "@/components/shared/auth-guard"
import { Logo } from "@/components/shared/logo"
import { MobileNav } from "@/components/shared/mobile-nav"
import { Sidebar } from "@/components/shared/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BusinessSwitcher } from "@/features/auth/business-switcher"
import { useSession } from "@/hooks/use-session"
import { listenSessionChannel } from "@/lib/session-channel"
import { useLogout } from "@/store/auth-store"

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const switching = useIsMutating({ mutationKey: ["switch"] }) > 0
  const logout = useLogout()
  const router = useRouter()
  const queryClient = useQueryClient()

  useEffect(() => {
    return listenSessionChannel(queryClient, () => router.replace("/login"))
  }, [queryClient, router])

  if (logout.isPending || logout.isSuccess) return <p role="status">Signing out…</p>
  if (logout.isError)
    return (
      <div role="alert">
        Sign out was not confirmed. <button onClick={() => logout.mutate()}>Retry sign out</button>
      </div>
    )
  return (
    <AuthGuard>
      <div className="bg-background flex h-screen overflow-hidden">
        <Sidebar />

        <div className="flex flex-1 flex-col overflow-hidden">
          <header className="border-border bg-card sticky top-0 z-40 border-b">
            <div className="flex h-14 items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <MobileNav />
                <div className="md:hidden">
                  <Logo size="sm" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <BusinessSwitcher />

                <DropdownMenu>
                  <DropdownMenuTrigger className="text-nav text-foreground hover:bg-secondary inline-flex items-center gap-2 rounded-lg px-3 py-1.5 transition-colors">
                    <div className="bg-primary/10 flex size-7 items-center justify-center rounded-full">
                      <User className="text-primary size-3.5" />
                    </div>
                    <span className="hidden max-w-[120px] truncate sm:inline">
                      {session?.full_name}
                    </span>
                    <ChevronDown className="size-3 opacity-50" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 rounded-xl">
                    <div className="px-3 py-2">
                      <p className="text-label text-foreground truncate">{session?.full_name}</p>
                      <p className="text-helper text-muted-foreground truncate">
                        {session?.business_name}
                      </p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => logout.mutate()}
                      className="text-destructive cursor-pointer gap-2 rounded-lg"
                    >
                      <LogOut className="size-3.5" />
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            {switching ? "Switching business…" : children}
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}
