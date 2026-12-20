"use client"

import { useQueryClient } from "@tanstack/react-query"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Logo } from "@/components/shared/logo"
import { BusinessPicker } from "@/features/auth/business-picker"
import { LoginForm } from "@/features/auth/login-form"
import { LoginHero } from "@/features/auth/login-hero"
import { useRedirectAuthenticated } from "@/hooks/use-session"
import { api, ApiError } from "@/lib/api-client"
import { broadcastBusinessSwitch } from "@/lib/session-channel"
import type { Business, LoginResult } from "@/types/auth"

type Step = "credentials" | "business-picker"

export default function LoginPage() {
  useRedirectAuthenticated()
  const router = useRouter()
  const queryClient = useQueryClient()

  const [step, setStep] = useState<Step>("credentials")
  const [challengeToken, setChallengeToken] = useState<string | null>(null)
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleCredentialsSubmit = async (values: { phone_number: string; password: string }) => {
    setError(null)
    try {
      const result = await api.post<LoginResult>("/auth/login", values)
      if (result.type === "authenticated") {
        queryClient.clear()
        broadcastBusinessSwitch(result.business_id)
        router.replace("/dashboard")
      } else {
        setChallengeToken(result.challenge_token)
        setBusinesses(result.businesses)
        setStep("business-picker")
      }
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.body.error.code === "CHALLENGE_INVALID") {
          setChallengeToken(null)
          setStep("credentials")
          setBusinesses([])
        }
        setError(err.message)
      } else {
        setError("Something went wrong. Please try again.")
      }
    }
  }

  const handleBusinessSelect = async (business: Business) => {
    if (!challengeToken) return
    setError(null)
    try {
      const result = await api.post<{ business_id: string }>("/auth/select-business", {
        challenge_token: challengeToken,
        business_id: business.id,
      })
      queryClient.clear()
      broadcastBusinessSwitch(result.business_id)
      router.replace("/dashboard")
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.body.error.code === "CHALLENGE_INVALID") {
          setChallengeToken(null)
          setStep("credentials")
          setBusinesses([])
        }
        setError(err.message)
      } else {
        setError("Something went wrong. Please try again.")
      }
    }
  }

  const handleBack = () => {
    setStep("credentials")
    setChallengeToken(null)
    setBusinesses([])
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

          {step === "business-picker" && (
            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
              <BusinessPicker
                businesses={businesses}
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
