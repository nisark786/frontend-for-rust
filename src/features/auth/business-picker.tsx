"use client"

import { ArrowLeft, Building2, Loader2 } from "lucide-react"
import { useState } from "react"

import { Card } from "@/components/ui/card"
import type { Business } from "@/types/auth"

interface BusinessPickerProps {
  businesses: Business[]
  onSelect: (business: Business) => Promise<void>
  onBack: () => void
}

export function BusinessPicker({ businesses, onSelect, onBack }: BusinessPickerProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleSelect = async (business: Business) => {
    setLoadingId(business.id)
    try {
      await onSelect(business)
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          disabled={loadingId !== null}
          onClick={onBack}
          className="text-helper text-muted-foreground hover:text-foreground mb-4 inline-flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          Back
        </button>
        <h2 className="text-heading-section text-foreground">Select a business</h2>
        <p className="text-body text-muted-foreground mt-1">Choose which business to sign into</p>
      </div>

      <div className="space-y-3">
        {businesses.map((business) => (
          <button type="button" disabled={loadingId!==null}
            key={business.id}
            className="w-full text-left border-border hover:border-primary/30 hover:bg-secondary cursor-pointer rounded-xl border p-4 transition-all duration-150"
            onClick={() => handleSelect(business)}
          >
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 flex size-10 items-center justify-center rounded-lg">
                <Building2 className="text-primary size-5" />
              </div>
              <div className="flex-1">
                <p className="text-heading-card text-foreground">{business.name}</p>
              </div>
              {loadingId === business.id && (
                <Loader2 className="text-primary size-4 animate-spin" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
