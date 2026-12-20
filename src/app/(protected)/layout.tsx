"use client"

import { Building2, LogOut, User } from "lucide-react"

import { AuthGuard } from "@/components/shared/auth-guard"
import { BusinessSwitcher } from "@/features/auth/business-switcher"
import { useAuthStore } from "@/store/auth-store"

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <AuthGuard>
      <div className="bg-background flex min-h-screen flex-col">
        <header className="border-border bg-card sticky top-0 z-40 border-b">
          <div className="flex h-14 items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary flex size-8 items-center justify-center rounded-lg">
                <Building2 className="text-primary-foreground size-4" />
              </div>
              <span className="text-heading-card text-foreground">Data Automation</span>
            </div>

            <div className="flex items-center gap-3">
              <BusinessSwitcher />

              <div className="flex items-center gap-2 rounded-lg px-3 py-1.5">
                <User className="text-muted-foreground size-4" />
                <span className="text-nav text-foreground">{user?.fullName}</span>
              </div>

              <button
                type="button"
                onClick={() => logout()}
                className="text-nav text-muted-foreground hover:bg-secondary hover:text-foreground inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors"
              >
                <LogOut className="size-4" />
                Sign out
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-6 py-6">{children}</main>
      </div>
    </AuthGuard>
  )
}
