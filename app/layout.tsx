import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import GoogleAnalytics from '@/components/GoogleAnalytics'
import { Analytics } from '@vercel/analytics/react'
import { LINKEDIN_URL, SITE_URL, X_URL } from "@/lib/site"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})


const DESCRIPTION =
  "Tanisha Naik is a design engineer & tech artist in NYC, designing for product and growth at early stage startups. Design @ TrueMarkets, building toliveby studio."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tanisha Naik · design engineer & tech artist",
    template: "%s · Tanisha Naik",
  },
  description: DESCRIPTION,
  applicationName: "Tanisha Naik",
  keywords: [
    "Tanisha Naik",
    "design engineer",
    "product designer",
    "tech artist",
    "creative technologist",
    "UX design",
    "AI interface design",
    "civic tech",
    "portfolio",
    "NYC",
  ],
  authors: [{ name: "Tanisha Naik", url: SITE_URL }],
  creator: "Tanisha Naik",
  publisher: "Tanisha Naik",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Tanisha Naik",
    locale: "en_US",
    title: "Tanisha Naik · design engineer & tech artist",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanisha Naik · design engineer & tech artist",
    description: DESCRIPTION,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Tanisha Naik",
              url: SITE_URL,
              image: `${SITE_URL}/assets/site/portrait.jpg`,
              jobTitle: "Design Engineer",
              description: DESCRIPTION,
              address: { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" },
              alumniOf: { "@type": "CollegeOrUniversity", name: "California State University, Fullerton" },
              sameAs: [LINKEDIN_URL, X_URL],
            }),
          }}
        />
        {children}
      </body>
    </html>
  )
}
