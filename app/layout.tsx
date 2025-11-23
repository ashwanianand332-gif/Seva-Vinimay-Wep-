import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/lib/auth-context"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Seva-Vinimay | Global Service Exchange Platform for International Startups",
  description:
    "Connect with verified service providers worldwide. Exchange expertise globally for international startups and professionals. 150+ countries, 500+ services.",
  generator: "v0.app",
  keywords:
    "freelance, service exchange, global platform, startup resources, international marketplace, skill exchange",
  authors: [{ name: "Seva-Vinimay Team" }],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Seva-Vinimay | Global Service Exchange Platform",
    description: "Connect with verified service providers worldwide. Exchange expertise globally.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["hi_IN"],
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5",
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased bg-gradient-to-b from-slate-50 to-slate-100`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
