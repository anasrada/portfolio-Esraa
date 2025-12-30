import type React from "react"
import type { Metadata } from "next"
import { Tajawal, Marhey } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800"],
})

const marhey = Marhey({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-script",
})

export const metadata: Metadata = {
  title: "الإدارية إسراء - مديرة أعمال",
  description: "بورتفوليو الإدارية إسراء - مديرة أعمال محترفة متخصصة في القيادة الاستراتيجية وإدارة الفرق",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.className} ${marhey.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
