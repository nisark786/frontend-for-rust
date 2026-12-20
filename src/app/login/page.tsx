"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Logo } from "@/components/shared/logo"
import { BusinessPicker } from "@/features/auth/business-picker"
import { LoginForm } from "@/features/auth/login-form"
import { LoginHero } from "@/features/auth/login-hero"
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
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left — Form side */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-[440px]">
          {/* Logo */}
          <div className="mb-10">
            <Logo size="md" />
          </div>

          {step === "credentials" && (
            <>
              <div className="mb-8">
                <h1 className="text-heading-login text-foreground">Sign In</h1>
                <p className="text-body text-muted-foreground mt-2">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/signup"
                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    Sign up
                  </Link>
                </p>
              </div>
              <LoginForm onSubmit={handleCredentialsSubmit} error={error} />
            </>
          )}

          {step === "business-picker" && identifyResult && (
            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
              <BusinessPicker
                fullName={identifyResult.full_name}
                businesses={identifyResult.businesses}
                onSelect={handleBusinessSelect}
                onBack={handleBack}
              />
            </div>
          )}

          {error && step === "business-picker" && (
            <div className="bg-status-overdue-bg mt-4 rounded-lg px-4 py-3">
              <p className="text-helper text-status-overdue">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Right — Decorative hero panel */}
      <LoginHero />
    </div>
  )
}
