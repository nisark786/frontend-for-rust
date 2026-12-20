"use client"

import { Card } from "@/components/ui/card"
import { useSession } from "@/hooks/use-session"

export default function DashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-heading-page text-foreground">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-border rounded-xl border p-6">
          <p className="text-table-header text-muted-foreground">Business</p>
          <p className="text-heading-card text-foreground mt-1">{session?.business_name}</p>
        </Card>

        <Card className="border-border rounded-xl border p-6">
          <p className="text-table-header text-muted-foreground">User</p>
          <p className="text-heading-card text-foreground mt-1">{session?.full_name}</p>
        </Card>

        <Card className="border-border rounded-xl border p-6">
          <p className="text-table-header text-muted-foreground">Permissions</p>
          <p className="text-heading-card text-foreground mt-1">
            {session?.permissions.length ?? 0}
          </p>
        </Card>
      </div>

      <Card className="border-border rounded-xl border p-6">
        <h2 className="text-heading-section text-foreground">Overview</h2>
        <p className="text-body text-muted-foreground mt-2">
          Welcome to Trace Stack. Use the sidebar to navigate when features become available.
          Inventory, invoicing, purchase orders, and reports are coming soon.
        </p>
      </Card>
    </div>
  )
}
