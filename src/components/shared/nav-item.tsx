"use client"

import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavItemProps {
  href: string
  label: string
  icon: LucideIcon
  collapsed?: boolean
  disabled?: boolean
  onClick?: () => void
}

export function NavItem({
  href,
  label,
  icon: Icon,
  collapsed = false,
  disabled = false,
  onClick,
}: NavItemProps) {
  const pathname = usePathname()
  const isActive = !disabled && (href === "/" ? pathname === "/" : pathname.startsWith(href))

  const className = `text-nav flex items-center gap-3 rounded-lg px-3 py-2 transition-colors border-l-2 ${
    disabled
      ? "text-muted-foreground/40 cursor-not-allowed border-transparent"
      : isActive
        ? "border-primary bg-secondary text-primary font-medium"
        : "text-muted-foreground hover:bg-secondary hover:text-foreground border-transparent"
  } ${collapsed ? "justify-center px-2" : ""}`

  if (disabled) {
    return (
      <span role="link" aria-disabled="true" title="Coming soon" className={className}>
        <Icon className="size-[18px] shrink-0" />
        {!collapsed && <span>{label}</span>}
      </span>
    )
  }

  return (
    <Link href={href} {...(onClick ? { onClick } : {})} className={className}>
      <Icon className="size-[18px] shrink-0" />
      {!collapsed && <span>{label}</span>}
    </Link>
  )
}
