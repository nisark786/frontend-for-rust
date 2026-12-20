"use client"

import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavItemProps {
  href: string
  label: string
  icon: LucideIcon
  collapsed?: boolean
  onClick?: () => void
}

export function NavItem({ href, label, icon: Icon, collapsed = false, onClick }: NavItemProps) {
  const pathname = usePathname()
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <Link
      href={href}
      {...(onClick ? { onClick } : {})}
      className={`text-nav flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
        isActive
          ? "border-primary bg-secondary text-primary border-l-2 font-medium"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground border-l-2 border-transparent"
      } ${collapsed ? "justify-center px-2" : ""}`}
    >
      <Icon className="size-[18px] shrink-0" />
      {!collapsed && <span>{label}</span>}
    </Link>
  )
}
