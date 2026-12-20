"use client"

import { Menu } from "lucide-react"
import { useState } from "react"

import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

import { Logo } from "./logo"
import { NavItem } from "./nav-item"
import { bottomItems, navItems } from "./sidebar"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="text-muted-foreground hover:bg-secondary hover:text-foreground inline-flex size-9 items-center justify-center rounded-lg transition-colors md:hidden">
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader className="flex h-14 items-center px-4">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Logo size="sm" />
        </SheetHeader>

        <Separator />

        <nav className="flex-1 space-y-1 p-2">
          {navItems.map((item) => (
            <NavItem key={item.href} {...item} onClick={() => setOpen(false)} />
          ))}
        </nav>

        <div className="space-y-1 p-2">
          <Separator className="my-2" />
          {bottomItems.map((item) => (
            <NavItem key={item.href} {...item} onClick={() => setOpen(false)} />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
