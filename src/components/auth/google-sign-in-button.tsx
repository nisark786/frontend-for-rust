"use client"

import Script from "next/script"
import { useEffect, useRef } from "react"

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string
            callback: (response: { credential: string }) => void
            auto_select?: boolean
            itp_support?: boolean
          }) => void
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: "outline" | "filled_blue" | "filled_black"
              size?: "large" | "medium" | "small"
              width?: number
              text?: "signin_with" | "signup_with" | "continue_with" | "signin"
              shape?: "rectangular" | "pill" | "circle" | "square"
            },
          ) => void
        }
      }
    }
  }
}

interface GoogleSignInButtonProps {
  onCredential: (idToken: string) => void
  disabled?: boolean
}

export function GoogleSignInButton({ onCredential, disabled }: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID

  function renderButton() {
    if (!window.google || !containerRef.current) return
    window.google.accounts.id.renderButton(containerRef.current, {
      theme: "outline",
      size: "large",
      width: containerRef.current.offsetWidth || 400,
      text: "continue_with",
      shape: "rectangular",
    })
  }

  // Called once when the GSI script finishes loading.
  function handleScriptLoad() {
    if (!window.google || !containerRef.current || !clientId) return
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: ({ credential }) => onCredential(credential),
      itp_support: true,
    })
    renderButton()
  }

  // Re-render the button when disabled state changes (e.g. after a form submit).
  // Does NOT call initialize again — only renderButton.
  useEffect(() => {
    if (window.google) renderButton()
  }, [disabled])

  if (!clientId) return null

  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />
      <div
        ref={containerRef}
        className="w-full"
        aria-label="Sign in with Google"
        style={disabled ? { pointerEvents: "none", opacity: 0.5 } : undefined}
      />
    </>
  )
}
