"use client"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  const dimensions = { sm: "size-7", md: "size-8", lg: "size-10" }
  const textSize = { sm: "text-sm", md: "text-heading-card", lg: "text-heading-section" }
  const iconSize = { sm: "text-xs", md: "text-sm", lg: "text-base" }

  return (
    <div className="flex items-center gap-2.5">
      <div className={`bg-primary ${dimensions[size]} flex items-center justify-center rounded-lg`}>
        <span className={`${iconSize[size]} font-bold tracking-tight text-white`}>TS</span>
      </div>
      {showText && (
        <span className={`${textSize[size]} text-foreground font-semibold tracking-tight`}>
          TraceStack
        </span>
      )}
    </div>
  )
}
