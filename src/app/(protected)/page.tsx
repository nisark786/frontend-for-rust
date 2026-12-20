"use client"

import { Card } from "@/components/ui/card"
import { useAuthStore } from "@/store/auth-store"

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-heading-page text-foreground">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-border rounded-xl border p-6">
          <p className="text-table-header text-muted-foreground">Business</p>
          <p className="text-heading-card text-foreground mt-1">{user?.businessName}</p>
        </Card>

        <Card className="border-border rounded-xl border p-6">
          <p className="text-table-header text-muted-foreground">User</p>
          <p className="text-heading-card text-foreground mt-1">{user?.fullName}</p>
        </Card>

        <Card className="border-border rounded-xl border p-6">
          <p className="text-table-header text-muted-foreground">Permissions</p>
          <p className="text-heading-card text-foreground mt-1">{user?.permissions.length ?? 0}</p>
        </Card>
      </div>

      <Card className="border-border rounded-xl border p-6">
        <h2 className="text-heading-section text-foreground">Quick start</h2>
        <p className="text-body text-muted-foreground mt-2">
          Your workspace is ready. Use the sidebar navigation to access inventory, invoices,
          purchase orders, and reports.
        </p>
      </Card>
    </div>
  )
}
