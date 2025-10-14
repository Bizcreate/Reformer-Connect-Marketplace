// ================================
// File: app/layout.tsx  (icon → PNG)
// ================================
import type { Metadata } from "next"
import { Inter, Cormorant_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { BRAND } from "@/lib/brand"
import { Navbar } from "@/components/site/Navbar"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const corm = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: BRAND.meta.title,
  description: BRAND.meta.description,
  generator: "v0.app",
  icons: {
    icon: BRAND.assets.icon,
    shortcut: BRAND.assets.icon,
    apple: BRAND.assets.icon,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${corm.variable}`}>
      <body className="bg-background text-foreground antialiased">
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
