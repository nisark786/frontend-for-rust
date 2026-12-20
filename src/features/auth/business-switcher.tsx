"use client"

import { Building2, ChevronDown } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useSession } from "@/hooks/use-session"
import { useSwitchBusiness } from "@/store/auth-store"

export function BusinessSwitcher() {
  const { data: session } = useSession()
  const switchBusiness = useSwitchBusiness()

  if (!session || session.businesses.length <= 1) return null

  const handleSwitch = (businessId: string) => {
    if (businessId === session.business_id) return
    switchBusiness.mutate({ businessId, from: session.business_id })
  }

  return (
    <>
      {" "}
      {switchBusiness.isError && (
        <span role="alert">Could not switch. Check your business and retry.</span>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          className="text-nav border-border bg-card text-foreground hover:bg-secondary inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-colors disabled:pointer-events-none disabled:opacity-50"
          disabled={switchBusiness.isPending}
        >
          <Building2 className="size-3.5" />
          <span className="max-w-[160px] truncate">{session.business_name}</span>
          <ChevronDown className="size-3 opacity-50" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 rounded-xl">
          {session.businesses.map((biz) => (
            <DropdownMenuItem
              key={biz.id}
              onClick={() => handleSwitch(biz.id)}
              className="cursor-pointer gap-2 rounded-lg"
            >
              <Building2 className="text-muted-foreground size-3.5" />
              <span className={biz.id === session.business_id ? "text-primary font-medium" : ""}>
                {biz.name}
              </span>
              {biz.id === session.business_id && (
                <span className="text-badge text-primary ml-auto">Active</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
