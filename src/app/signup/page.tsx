"use client"

import { useQueryClient } from "@tanstack/react-query"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Logo } from "@/components/shared/logo"
import { LoginHero } from "@/features/auth/login-hero"
import { SignupForm } from "@/features/auth/signup-form"
import { useRedirectAuthenticated } from "@/hooks/use-session"
import { api, ApiError } from "@/lib/api-client"
import { broadcastBusinessSwitch } from "@/lib/session-channel"

export default function SignupPage() {
  useRedirectAuthenticated()
  const router = useRouter()
  const queryClient = useQueryClient()
  const [error, setError] = useState<string | null>(null)
  const [step, setStep] = useState<"account" | "business">("account")

  const stepTitles = {
    account: {
      heading: "Create your account",
      sub: "Start your free trial — no credit card needed.",
    },
    business: { heading: "Set up your business", sub: "You can add more details after sign-up." },
  }

  const handleSubmit = async (values: {
    phone_number: string
    password: string
    full_name: string
    business_name: string
  }) => {
    setError(null)
    try {
      const result = await api.post<{ business_id: string }>("/auth/register", values)
      queryClient.clear()
      broadcastBusinessSwitch(result.business_id)
      router.replace("/dashboard")
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        return (
          err.body.error.fields ??
          (err.body.error.code === "PHONE_ALREADY_REGISTERED"
            ? { phone_number: [err.message] }
            : undefined)
        )
      } else {
        setError("Something went wrong. Please try again.")
      }
    }
    return undefined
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

          <div className="mb-8">
            <h1 className="text-heading-login text-foreground">{stepTitles[step].heading}</h1>
            <p className="text-body text-muted-foreground mt-2">{stepTitles[step].sub}</p>
          </div>

          <SignupForm onSubmit={handleSubmit} error={error} onStepChange={setStep} />

          <p className="text-muted-foreground mt-8 text-center text-sm">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right — Decorative hero panel */}
      <LoginHero />
    </div>
  )
}
