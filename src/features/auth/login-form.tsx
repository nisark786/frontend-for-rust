"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .refine(
      (v) => Array.from(v).length >= 1 && Array.from(v).length <= 256,
      "Use 1 to 256 characters",
    ),
})

type LoginFormValues = z.infer<typeof loginSchema>

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
  onGoogleCredential: (idToken: string) => Promise<void>
  error: string | null
}

export function LoginForm({ onSubmit, onGoogleCredential, error }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const handleFormSubmit = async (values: LoginFormValues) => {
    setIsLoading(true)
    try {
      await onSubmit(values)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogle = async (idToken: string) => {
    setIsLoading(true)
    try {
      await onGoogleCredential(idToken)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email" className="text-label text-muted-foreground">
          Email
        </Label>
        <Input
          id="email"
          autoComplete="email"
          type="email"
          inputMode="email"
          placeholder="you@example.com"
          className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
          {...register("email")}
        />
        {errors.email && <p className="text-helper text-destructive">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password" className="text-label text-muted-foreground">
          Password
        </Label>
        <div className="relative">
          <Input
            id="password"
            autoComplete="current-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="h-[55px] rounded-xl border-[#CBD5E0] bg-[#F7FAFC] pr-12 text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
            {...register("password")}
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
        {errors.password && (
          <p className="text-helper text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
        >
          Forgot password?
        </Link>
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-status-overdue-bg rounded-lg px-4 py-3">
          <p role="alert" className="text-helper text-status-overdue">
            {error}
          </p>
        </div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        className="text-button-lg h-[60px] w-full rounded-[20px]"
        disabled={isLoading}
      >
        {isLoading && <Loader2 className="animate-spin" />}
        Sign In
      </Button>

      {/* Divider */}
      <div className="relative flex items-center gap-3">
        <div className="border-border flex-1 border-t" />
        <span className="text-muted-foreground text-xs">or</span>
        <div className="border-border flex-1 border-t" />
      </div>

      {/* Google Sign-In */}
      <GoogleSignInButton onCredential={handleGoogle} disabled={isLoading} />
    </form>
  )
}
