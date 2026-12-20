"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { Card } from "@/components/ui/card"
import { BusinessPicker } from "@/features/auth/business-picker"
import { LoginForm } from "@/features/auth/login-form"
import { ApiError } from "@/lib/api-client"
import { useAuthStore } from "@/store/auth-store"
import type { IdentifyBusiness, IdentifyResponse } from "@/types/auth"

type Step = "credentials" | "business-picker"

export default function LoginPage() {
  const router = useRouter()
  const { identify, login } = useAuthStore()

  const [step, setStep] = useState<Step>("credentials")
  const [identifyResult, setIdentifyResult] = useState<IdentifyResponse | null>(null)
  const [credentials, setCredentials] = useState<{ phone_number: string; password: string } | null>(
    null,
  )
  const [error, setError] = useState<string | null>(null)

  const handleCredentialsSubmit = async (values: { phone_number: string; password: string }) => {
    setError(null)

    try {
      const result = await identify(values)
      setCredentials(values)

      if (result.businesses.length === 1) {
        const biz = result.businesses[0]!
        await login(
          {
            phone_number: values.phone_number,
            password: values.password,
            business_id: biz.id,
          },
          biz.name,
        )
        router.push("/")
      } else if (result.businesses.length === 0) {
        setError("No active businesses found for this account")
      } else {
        setIdentifyResult(result)
        setStep("business-picker")
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.body.error)
      } else {
        setError("Something went wrong. Please try again.")
      }
    }
  }

  const handleBusinessSelect = async (business: IdentifyBusiness) => {
    if (!credentials) return
    setError(null)

    try {
      await login(
        {
          phone_number: credentials.phone_number,
          password: credentials.password,
          business_id: business.id,
        },
        business.name,
      )
      router.push("/")
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.body.error)
      } else {
        setError("Something went wrong. Please try again.")
      }
    }
  }

  const handleBack = () => {
    setStep("credentials")
    setIdentifyResult(null)
    setError(null)
  }

  return (
    <div className="bg-background flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Card className="border-border bg-card rounded-xl border p-8 shadow-sm">
          {step === "credentials" && (
            <>
              <div className="mb-8 text-center">
                <h1 className="text-heading-login text-foreground">Sign in</h1>
                <p className="text-body text-muted-foreground mt-2">
                  Enter your credentials to access the platform
                </p>
              </div>
              <LoginForm onSubmit={handleCredentialsSubmit} error={error} />
            </>
          )}

          {step === "business-picker" && identifyResult && (
            <BusinessPicker
              fullName={identifyResult.full_name}
              businesses={identifyResult.businesses}
              onSelect={handleBusinessSelect}
              onBack={handleBack}
            />
          )}

          {error && step === "business-picker" && (
            <div className="bg-status-overdue-bg mt-4 rounded-lg px-4 py-3">
              <p className="text-helper text-status-overdue">{error}</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
