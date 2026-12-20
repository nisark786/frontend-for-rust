import Image from "next/image"

export function LoginHero() {
  return (
    <div className="relative hidden h-full overflow-hidden bg-[#253D2C] lg:flex lg:flex-col lg:items-center lg:justify-center">
      {/* Decorative SVG shapes */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 600 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Large ellipse — top right */}
        <ellipse
          cx="520"
          cy="180"
          rx="280"
          ry="280"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="520"
          cy="180"
          rx="220"
          ry="220"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="520"
          cy="180"
          rx="160"
          ry="160"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="1"
          fill="none"
        />

        {/* Medium ellipse — bottom left */}
        <ellipse
          cx="80"
          cy="720"
          rx="240"
          ry="240"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="80"
          cy="720"
          rx="180"
          ry="180"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
          fill="none"
        />

        {/* Small accent ellipse — center */}
        <ellipse cx="300" cy="450" rx="120" ry="120" fill="rgba(255,255,255,0.03)" />

        {/* Gradient glow */}
        <circle cx="400" cy="350" r="200" fill="url(#glow)" />
        <defs>
          <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(104,186,127,0.12)" />
            <stop offset="100%" stopColor="rgba(104,186,127,0)" />
          </radialGradient>
        </defs>
      </svg>

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-12 text-center">
        {/* Logo mark — reverse variant for dark background */}
        <Image src="/logo/mark-reverse.svg" alt="" width={96} height={96} priority />

        <div className="space-y-3">
          <Image
            src="/logo/trace-stack-reverse.svg"
            alt="Trace Stack"
            width={280}
            height={47}
            className="h-auto"
            priority
          />
          <p className="max-w-xs text-lg leading-relaxed text-white/70">
            Manufacturing &amp; Wholesale Operations Platform
          </p>
        </div>

        {/* Feature highlights */}
        <div className="mt-4 grid gap-4 text-left">
          <div className="flex items-start gap-3">
            <div className="mt-1 size-2 shrink-0 rounded-full bg-emerald-400" />
            <p className="text-sm leading-relaxed text-white/60">
              Real-time inventory tracking across warehouses
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="mt-1 size-2 shrink-0 rounded-full bg-emerald-400" />
            <p className="text-sm leading-relaxed text-white/60">
              Automated invoicing and purchase orders
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="mt-1 size-2 shrink-0 rounded-full bg-emerald-400" />
            <p className="text-sm leading-relaxed text-white/60">
              Comprehensive business analytics and reports
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
