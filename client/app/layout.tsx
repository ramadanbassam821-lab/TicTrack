import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto, JetBrains_Mono } from "next/font/google"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const roboto = Roboto({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-roboto" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "TicTrack - Device Support Portal",
  description: "Submit, manage, and track device support tickets efficiently",
  generator: "TicTrack",
  icons: {
    icon: "/ElSewedy Logo.png",
    shortcut: "/ElSewedy Logo.png",
    apple: "/ElSewedy Logo.png",
  },
}

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Fireworks from "@/components/ui/fireworks"
import { UserThemeProvider } from "@/components/theme-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${roboto.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <UserThemeProvider
          attribute="class"
          defaultTheme="light"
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
