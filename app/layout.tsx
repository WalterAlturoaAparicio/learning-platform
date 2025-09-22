import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"
import "./globals.css"

export const metadata: Metadata = {
  title: "LearnHub - Learning Management Platform",
  description: "Modern learning management platform for personal growth and education",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          {children}
          <MobileBottomNav />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
