import "./globals.css"

import type { Metadata } from "next"
import { Geist_Mono, Inter, Noto_Sans_Malayalam } from "next/font/google"

import { QueryProvider } from "@/components/shared/query-provider"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
const notoMalayalam = Noto_Sans_Malayalam({
  variable: "--font-noto-sans-malayalam",
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "TraceStack",
  description: "Manufacturing and wholesale operations platform",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} ${notoMalayalam.variable}`}
    >
      <body className="antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}
