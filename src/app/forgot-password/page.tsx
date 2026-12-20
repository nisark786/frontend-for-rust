import { ArrowLeft, ShieldQuestion } from "lucide-react"
import Link from "next/link"

import { Logo } from "@/components/shared/logo"
import { LoginHero } from "@/features/auth/login-hero"

export default function ForgotPasswordPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left — Content side */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-[440px]">
          <div className="mb-10">
            <Logo size="md" />
          </div>

          <div className="flex flex-col items-start gap-6">
            <div className="bg-primary/10 flex size-14 items-center justify-center rounded-2xl">
              <ShieldQuestion className="text-primary size-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-heading-login text-foreground">Reset your password</h1>
              <p className="text-body text-muted-foreground max-w-sm leading-relaxed">
                Please contact your business administrator to reset your password. They can update
                it from the Settings panel.
              </p>
            </div>

            <Link
              href="/login"
              className="text-button text-primary hover:text-primary/80 mt-2 inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="size-4" />
              Back to sign in
            </Link>
          </div>
        </div>
      </div>

      {/* Right — Decorative hero panel */}
      <LoginHero />
    </div>
  )
}
