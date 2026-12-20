"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const loginSchema = z.object({
  phone_number: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
  password: z.string().min(1, "Password is required"),
})

type LoginFormValues = z.infer<typeof loginSchema>

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
  error: string | null
}

export function LoginForm({ onSubmit, error }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone_number: "",
      password: "",
    },
  })

  const handleFormSubmit = async (values: LoginFormValues) => {
    setIsLoading(true)
    try {
      await onSubmit({ ...values, phone_number: `+91${values.phone_number}` })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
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
            type="tel"
            inputMode="numeric"
            placeholder="9876543210"
            maxLength={10}
            className="h-[55px] rounded-l-none rounded-r-xl border-[#CBD5E0] bg-[#F7FAFC] text-base text-[#4A5568] placeholder:text-[#A0AEC0]"
            {...register("phone_number")}
          />
        </div>
        {errors.phone_number && (
          <p className="text-helper text-destructive">{errors.phone_number.message}</p>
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

      {/* Remember me + Forgot password */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember" className="text-muted-foreground text-sm font-normal">
            Remember me
          </Label>
        </div>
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
          <p className="text-helper text-status-overdue">{error}</p>
        </div>
      )}

      {/* Submit button */}
      <Button
        type="submit"
        className="text-button-lg h-[60px] w-full rounded-[20px]"
        disabled={isLoading}
      >
        {isLoading && <Loader2 className="animate-spin" />}
        Sign In
      </Button>
    </form>
  )
}
