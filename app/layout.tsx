import type React from "react"
import type { Metadata } from "next"
// <CHANGE> Importing elegant fonts for bridal aesthetic with Hebrew support
import { Cormorant_Garamond, Inter, Noto_Sans_Hebrew } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AccessibilityWidget } from "@/components/accessibility-widget"
import "./globals.css"

// <CHANGE> Using Cormorant Garamond for elegant serif headings
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
})

// <CHANGE> Using Inter for clean body text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

// <CHANGE> Using Noto Sans Hebrew for Hebrew text
const notoHebrew = Noto_Sans_Hebrew({
  subsets: ["hebrew"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-hebrew",
})

export const metadata: Metadata = {
  // <CHANGE> Updated metadata for bridal designer in Hebrew
  title: "שמלות כלה וערב מותאמות אישית | עיצוב מחושב",
  description:
    "שמלות כלה וערב אלגנטיות ומותאמות אישית. גישה רגועה ואישית למציאת השמלה המושלמת שלך — בלי לחץ, רק טיפול.",
  generator: "v0.app",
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
}

export const viewport = {
  themeColor: "#F8E9E9",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl" className={`${cormorant.variable} ${inter.variable} ${notoHebrew.variable}`}>
      <body className={`font-hebrew antialiased`}>
        {/* Skip to main content link for keyboard accessibility */}
        <a href="#main-content" className="skip-to-content">
          דלג לתוכן הראשי
        </a>
        {children}
        <AccessibilityWidget />
        <Analytics />
      </body>
    </html>
  )
}
