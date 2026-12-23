"use client"

import { useQueryClient } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BusinessPicker } from "@/features/auth/business-picker"
import { LoginForm } from "@/features/auth/login-form"
import { LoginHero } from "@/features/auth/login-hero"
import { useRedirectAuthenticated } from "@/hooks/use-session"
import { api, ApiError } from "@/lib/api-client"
import { broadcastBusinessSwitch } from "@/lib/session-channel"
import type { Business, GoogleSignInResult, LoginResult } from "@/types/auth"

type Step = "credentials" | "business-picker" | "needs-business-name"

export default function LoginPage() {
  useRedirectAuthenticated()
  const queryClient = useQueryClient()

  const [step, setStep] = useState<Step>("credentials")
  const [challengeToken, setChallengeToken] = useState<string | null>(null)
  const [pendingToken, setPendingToken] = useState<string | null>(null)
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [error, setError] = useState<string | null>(null)

  function handleAuthenticated(result: { business_id: string }) {
    queryClient.clear()
    broadcastBusinessSwitch(result.business_id)
    window.location.replace("/dashboard")
  }

  const handleCredentialsSubmit = async (values: { email: string; password: string }) => {
    setError(null)
    try {
      const result = await api.post<LoginResult>("/auth/login", values)
      if (result.type === "authenticated") {
        handleAuthenticated(result)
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

  const handleGoogleCredential = async (idToken: string) => {
    setError(null)
    try {
      const result = await api.post<GoogleSignInResult>("/auth/google", { id_token: idToken })
      if ("status" in result && result.status === "needs_business") {
        setPendingToken(result.pending_token)
        setStep("needs-business-name")
      } else {
        const lr = result as LoginResult
        if (lr.type === "authenticated") {
          handleAuthenticated(lr)
        } else {
          setChallengeToken(lr.challenge_token)
          setBusinesses(lr.businesses)
          setStep("business-picker")
        }
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError("Google sign-in failed. Please try again.")
      }
    }
  }

  const handleGoogleComplete = async (businessName: string) => {
    if (!pendingToken) return
    setError(null)
    try {
      const result = await api.post<LoginResult>("/auth/google/complete", {
        pending_token: pendingToken,
        business_name: businessName,
      })
      if (result.type === "authenticated") {
        handleAuthenticated(result)
      } else {
        setChallengeToken(result.challenge_token)
        setBusinesses(result.businesses)
        setStep("business-picker")
      }
    } catch (err) {
      if (err instanceof ApiError) {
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
      window.location.replace("/dashboard")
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
    setPendingToken(null)
    setBusinesses([])
    setError(null)
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-[440px]">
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
              <LoginForm
                onSubmit={handleCredentialsSubmit}
                onGoogleCredential={handleGoogleCredential}
                error={error}
              />
            </>
          )}

          {step === "needs-business-name" && (
            <BusinessNameStep onSubmit={handleGoogleComplete} onBack={handleBack} error={error} />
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

      <LoginHero />
    </div>
  )
}

function BusinessNameStep({
  onSubmit,
  onBack,
  error,
}: {
  onSubmit: (name: string) => Promise<void>
  onBack: () => void
  error: string | null
}) {
  const [value, setValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    setIsLoading(true)
    try {
      await onSubmit(value.trim())
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="mb-8">
        <h1 className="text-heading-login text-foreground">One last step</h1>
        <p className="text-body text-muted-foreground mt-2">
          What&apos;s the name of your business?
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="business_name">Business name</Label>
        <Input
          id="business_name"
          type="text"
          autoFocus
          placeholder="e.g. Kerala Traders"
          className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>

      {error && (
        <div className="bg-status-overdue-bg rounded-lg px-4 py-3">
          <p role="alert" className="text-helper text-status-overdue">
            {error}
          </p>
        </div>
      )}

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-[60px] flex-1 rounded-[20px]"
          onClick={onBack}
        >
          Back
        </Button>
        <Button
          type="submit"
          className="text-button-lg h-[60px] flex-1 rounded-[20px]"
          disabled={isLoading || !value.trim()}
        >
          {isLoading && <Loader2 className="animate-spin" />}
          Continue
        </Button>
      </div>
    </form>
  )
}
