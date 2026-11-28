import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import GoogleAnalytics from '@/components/GoogleAnalytics'
import { Analytics } from '@vercel/analytics/react'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})


export const metadata: Metadata = {
  title: "Tanisha Naik's Portfolio",
  description: "Showcasing UX Design & Graphic Work for Web, App, & More.",
  metadataBase: new URL("https://ilikepapaya.vercel.app"),
  keywords: ["UX Design", "Web Development", "Portfolio", "Branding", "Tanisha Naik"],
  authors: [{ name: "Tanisha Naik" }],
  creator: "Tanisha Naik",
  publisher: "Tanisha Naik",
  openGraph: {
    title: "Tanisha Naik's Portfolio",
    description: "Showcasing Product Design, UX/UI & Branding for Web, App, & Digital Products.",
    type: "website",
    url: "https://ilikepapaya.vercel.app",
    siteName: "ilikepapaya",
    locale: "en_US",
    images: [
      {
        url: "/assets/centralpark.jpeg",
        width: 1200,
        height: 630,
        alt: "Tanisha Naik's Portfolio - Product Design, UX/UI, Branding, & Web Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanisha Naik's Portfolio",
    description: "Tanisha Naik's Portfolio - Product Design, UX/UI, Branding, & Web Development",
    images: ["/assets/centralpark.jpeg"],
    creator: "@rena1ssance9irl",
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <GoogleAnalytics />
      <Analytics />
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
