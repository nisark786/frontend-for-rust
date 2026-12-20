"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const loginSchema = z.object({
  phone_number: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\+\d{8,15}$/, "Enter a valid phone number (e.g. +919876543210)"),
  password: z.string().min(1, "Password is required"),
})

type LoginFormValues = z.infer<typeof loginSchema>

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
  error: string | null
}

export function LoginForm({ onSubmit, error }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false)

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
      await onSubmit(values)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="phone_number" className="text-label">
          Phone Number
        </Label>
        <Input
          id="phone_number"
          type="tel"
          placeholder="+919876543210"
          className="text-input h-11 rounded-lg"
          {...register("phone_number")}
        />
        {errors.phone_number && (
          <p className="text-helper text-destructive">{errors.phone_number.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-label">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          className="text-input h-11 rounded-lg"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-helper text-destructive">{errors.password.message}</p>
        )}
      </div>

      {error && (
        <div className="bg-status-overdue-bg rounded-lg px-4 py-3">
          <p className="text-helper text-status-overdue">{error}</p>
        </div>
      )}

      <Button type="submit" className="text-button h-11 w-full rounded-lg" disabled={isLoading}>
        {isLoading && <Loader2 className="animate-spin" />}
        Sign In
      </Button>
    </form>
  )
}
