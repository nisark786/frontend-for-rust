import "./globals.css"

import type { Metadata } from "next"
import { Geist, Geist_Mono, Noto_Sans_Malayalam } from "next/font/google"

import { QueryProvider } from "@/components/shared/query-provider"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
const notoMalayalam = Noto_Sans_Malayalam({
  variable: "--font-noto-sans-malayalam",
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Data Automation Platform",
  description: "Manufacturing and wholesale operations platform",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoMalayalam.variable} antialiased`}
      >
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}
