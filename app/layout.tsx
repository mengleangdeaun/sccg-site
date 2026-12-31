import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { cn } from "@/lib/utils"

// The dashboard's typeface, split so that the Khmer half only loads on pages with Khmer text.
const interLatin = localFont({
  src: "./fonts/inter-khmer-looped-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter-latin",
  display: "swap",
})

const interKhmer = localFont({
  src: "./fonts/inter-khmer-looped-khmer-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter-khmer",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+1780-17DD, U+17E0-17E9, U+200C, U+25CC",
    },
  ],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.scc-group.asia"),
  verification: {
    google: "DbbHfb-qkd9dtt780ovukRHViGqPS2GWJNtrOXKBLA8",
  },
  title: {
    default: "SCC Group | Heat Insulation & Construction Materials",
    template: "%s | SCC Group" 
  },
  description: "SCC Group provides high-quality products that solve core infrastructure problems in Cambodia...",
  openGraph: {
    title: "SCC Group | High-Quality Products & Services",
    description: "Contributing to the development of Cambodia since 2007...",
    url: "https://www.scc-group.asia",
    siteName: "SCC Group",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/image-dna.jpg",
        width: 1200,
        height: 630,
        alt: "SCC Group Cambodia",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "SCC Group | Heat Insulation & Construction Materials",
    description: "Specializing in heat protection window films, acoustic foam, and construction materials in Cambodia.",
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", interLatin.variable, interKhmer.variable)}
    >
      <body className="flex min-h-svh flex-col">
        <ThemeProvider>
          <a
            href="#content"
            className="sr-only z-50 rounded-lg bg-popover px-4 py-2 text-sm font-medium shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
