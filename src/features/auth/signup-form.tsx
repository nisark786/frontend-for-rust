"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const accountSchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .refine(
        (v) => Array.from(v).length >= 2 && Array.from(v).length <= 100 && !/\p{Cc}/u.test(v),
        "Use 2 to 100 printable characters",
      ),
    phone_number: z
      .string()
      .min(1, "Phone number is required")
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
    password: z
      .string()
      .refine(
        (v) => Array.from(v).length >= 8 && Array.from(v).length <= 256,
        "Use 8 to 256 characters",
      ),
    confirm_password: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.password === d.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  })

const businessSchema = z.object({
  business_name: z
    .string()
    .trim()
    .refine(
      (v) => Array.from(v).length >= 2 && Array.from(v).length <= 150 && !/\p{Cc}/u.test(v),
      "Use 2 to 150 printable characters",
    ),
})

type AccountValues = z.infer<typeof accountSchema>
type BusinessValues = z.infer<typeof businessSchema>

interface SignupFormProps {
  onSubmit: (values: {
    phone_number: string
    password: string
    full_name: string
    business_name: string
  }) => Promise<void | Record<string, string[]>>
  error: string | null
  onStepChange?: (step: "account" | "business") => void
}

export function SignupForm({ onSubmit, error, onStepChange }: SignupFormProps) {
  const [step, setStep] = useState<"account" | "business">("account")

  const goToStep = (s: "account" | "business") => {
    setStep(s)
    onStepChange?.(s)
  }
  const [accountData, setAccountData] = useState<AccountValues | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const accountForm = useForm<AccountValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: { full_name: "", phone_number: "", password: "", confirm_password: "" },
  })

  const businessForm = useForm<BusinessValues>({
    resolver: zodResolver(businessSchema),
    defaultValues: { business_name: "" },
  })

  const handleAccountNext = accountForm.handleSubmit((values) => {
    setAccountData(values)
    goToStep("business")
  })

  const handleBusinessSubmit = businessForm.handleSubmit(async (values) => {
    if (!accountData) return
    setIsLoading(true)
    try {
      const fields = await onSubmit({
        phone_number: `+91${accountData.phone_number}`,
        password: accountData.password,
        full_name: accountData.full_name,
        business_name: values.business_name,
      })
      if (fields) {
        for (const key of ["phone_number", "full_name", "password"] as const) {
          if (fields[key]?.[0]) {
            goToStep("account")
            accountForm.setError(key, { message: fields[key][0] })
          }
        }
        if (fields.business_name?.[0])
          businessForm.setError("business_name", { message: fields.business_name[0] })
      }
    } finally {
      setIsLoading(false)
    }
  })

  return (
    <div>
      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-3">
        <div
          className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
            step === "account" ? "bg-primary text-white" : "bg-primary text-white opacity-60"
          }`}
        >
          1
        </div>
        <div
          className={`h-px flex-1 transition-colors ${step === "business" ? "bg-primary" : "bg-border"}`}
        />
        <div
          className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
            step === "business"
              ? "bg-primary text-white"
              : "border-border text-muted-foreground border-2 bg-transparent"
          }`}
        >
          2
        </div>
      </div>

      {step === "account" && (
        <form onSubmit={handleAccountNext} className="space-y-5">
          {/* Full name */}
          <div className="space-y-2">
            <Label htmlFor="full_name" className="text-label text-muted-foreground">
              Full Name
            </Label>
            <Input
              id="full_name"
              autoComplete="name"
              type="text"
              placeholder="Nisar K"
              className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
              {...accountForm.register("full_name")}
            />
            {accountForm.formState.errors.full_name && (
              <p className="text-helper text-destructive">
                {accountForm.formState.errors.full_name.message}
              </p>
            )}
          </div>

          {/* Phone number */}
          <div className="space-y-2">
            <Label htmlFor="phone_number" className="text-label text-muted-foreground">
              Phone Number
            </Label>
            <div className="flex">
              <div className="text-muted-foreground inline-flex h-[55px] items-center rounded-l-xl border border-r-0 border-[#CBD5E0] bg-[#F7FAFC] px-4 text-base font-medium">
                +91
              </div>
              <Input
                id="phone_number"
                autoComplete="username"
                type="tel"
                inputMode="numeric"
                placeholder="9876543210"
                maxLength={10}
                className="h-[55px] rounded-l-none rounded-r-xl border-[#CBD5E0] bg-[#F7FAFC] text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
                {...accountForm.register("phone_number")}
              />
            </div>
            {accountForm.formState.errors.phone_number && (
              <p className="text-helper text-destructive">
                {accountForm.formState.errors.phone_number.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-label text-muted-foreground">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                autoComplete="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] pr-12 text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
                {...accountForm.register("password")}
              />
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
            {accountForm.formState.errors.password && (
              <p className="text-helper text-destructive">
                {accountForm.formState.errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm password */}
          <div className="space-y-2">
            <Label htmlFor="confirm_password" className="text-label text-muted-foreground">
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="confirm_password"
                autoComplete="new-password"
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] pr-12 text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
                {...accountForm.register("confirm_password")}
              />
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
                onClick={() => setShowConfirm(!showConfirm)}
                tabIndex={-1}
              >
                {showConfirm ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
            {accountForm.formState.errors.confirm_password && (
              <p className="text-helper text-destructive">
                {accountForm.formState.errors.confirm_password.message}
              </p>
            )}
          </div>

          <Button type="submit" className="text-button-lg h-[60px] w-full rounded-[20px]">
            Continue
          </Button>
        </form>
      )}

      {step === "business" && (
        <form onSubmit={handleBusinessSubmit} className="space-y-5">
          {/* Business name */}
          <div className="space-y-2">
            <Label htmlFor="business_name" className="text-label text-muted-foreground">
              Business Name
            </Label>
            <Input
              id="business_name"
              autoComplete="organization"
              type="text"
              placeholder="e.g. Nisar Wholesale Traders"
              className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
              autoFocus
              {...businessForm.register("business_name")}
            />
            {businessForm.formState.errors.business_name && (
              <p className="text-helper text-destructive">
                {businessForm.formState.errors.business_name.message}
              </p>
            )}
          </div>

          {/* Error message */}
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
              onClick={() => goToStep("account")}
            >
              Back
            </Button>
            <Button
              type="submit"
              className="text-button-lg h-[60px] flex-1 rounded-[20px]"
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="animate-spin" />}
              Create Account
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
