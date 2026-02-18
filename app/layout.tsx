import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TikTrack - Device Support Portal",
  description: "Manage and track device repair tickets efficiently with TikTrack",
  generator: "TikTrack",
  icons: {
    icon: "/ElSewedy Logo.png",
    shortcut: "/ElSewedy Logo.png",
    apple: "/ElSewedy Logo.png",
  },
}

import Fireworks from "@/components/ui/fireworks"
import { UserThemeProvider } from "@/components/theme-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <UserThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <Fireworks />
        </UserThemeProvider>
      </body>
    </html>
  )
}
