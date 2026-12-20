"use client"

import Image from "next/image"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  variant?: "primary" | "reverse" | "white"
}

const dimensions = {
  sm: { mark: 28, full: { width: 120, height: 28 } },
  md: { mark: 32, full: { width: 140, height: 32 } },
  lg: { mark: 44, full: { width: 192, height: 44 } },
}

export function Logo({ size = "md", showText = true, variant = "primary" }: LogoProps) {
  const dim = dimensions[size]

  if (showText) {
    return (
      <Image
        src={`/logo/trace-stack-${variant}.svg`}
        alt="Trace Stack"
        width={dim.full.width}
        height={dim.full.height}
        priority
      />
    )
  }

  return (
    <Image
      src={`/logo/mark-${variant}.svg`}
      alt="Trace Stack"
      width={dim.mark}
      height={dim.mark}
      priority
    />
  )
}
