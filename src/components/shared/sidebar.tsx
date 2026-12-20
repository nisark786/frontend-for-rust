"use client"

import {
  BarChart3,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react"
import { useState } from "react"

import { Separator } from "@/components/ui/separator"

import { Logo } from "./logo"
import { NavItem } from "./nav-item"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inventory", label: "Inventory", icon: Package, disabled: true },
  { href: "/invoices", label: "Invoices", icon: FileText, disabled: true },
  { href: "/purchase-orders", label: "Purchase Orders", icon: ShoppingCart, disabled: true },
  { href: "/customers", label: "Customers", icon: Users, disabled: true },
  { href: "/reports", label: "Reports", icon: BarChart3, disabled: true },
]

const bottomItems = [{ href: "/settings", label: "Settings", icon: Settings, disabled: true }]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`border-border bg-card hidden h-screen flex-col border-r transition-all duration-200 md:flex ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className={`flex h-14 items-center ${collapsed ? "justify-center px-2" : "px-4"}`}>
        <Logo size="sm" showText={!collapsed} />
      </div>

      <Separator />

      <nav className="flex-1 space-y-1 overflow-y-auto p-2">
        {navItems.map((item) => (
          <NavItem key={item.href} {...item} collapsed={collapsed} />
        ))}
      </nav>

      <div className="space-y-1 p-2">
        {bottomItems.map((item) => (
          <NavItem key={item.href} {...item} collapsed={collapsed} />
        ))}

        <Separator className="my-2" />

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="text-muted-foreground hover:bg-secondary hover:text-foreground flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors"
        >
          {collapsed ? (
            <ChevronsRight className="mx-auto size-[18px]" />
          ) : (
            <>
              <ChevronsLeft className="size-[18px]" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}

export { bottomItems, navItems }
