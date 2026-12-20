"use client"

import { Building2, ChevronDown } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuthStore } from "@/store/auth-store"

export function BusinessSwitcher() {
  const router = useRouter()
  const user = useAuthStore((s) => s.user)
  const businesses = useAuthStore((s) => s.businesses)
  const switchBusiness = useAuthStore((s) => s.switchBusiness)
  const [isSwitching, setIsSwitching] = useState(false)

  if (businesses.length <= 1) return null

  const handleSwitch = async (businessId: string, businessName: string) => {
    if (businessId === user?.businessId) return
    setIsSwitching(true)
    try {
      await switchBusiness(businessId, businessName)
      router.refresh()
    } catch {
      // Stay on current business if switch fails
    } finally {
      setIsSwitching(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="text-nav border-border bg-card text-foreground hover:bg-secondary inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-colors disabled:pointer-events-none disabled:opacity-50"
        disabled={isSwitching}
      >
        <Building2 className="size-3.5" />
        <span className="max-w-[160px] truncate">{user?.businessName}</span>
        <ChevronDown className="size-3 opacity-50" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-xl">
        {businesses.map((biz) => (
          <DropdownMenuItem
            key={biz.id}
            onClick={() => handleSwitch(biz.id, biz.name)}
            className="cursor-pointer gap-2 rounded-lg"
          >
            <Building2 className="text-muted-foreground size-3.5" />
            <span className={biz.id === user?.businessId ? "text-primary font-medium" : ""}>
              {biz.name}
            </span>
            {biz.id === user?.businessId && (
              <span className="text-badge text-primary ml-auto">Active</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
