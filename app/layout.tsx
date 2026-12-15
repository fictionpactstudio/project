import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display, EB_Garamond, Anton } from 'next/font/google'

import './globals.css'
import { withBasePath } from '@/lib/base-path'

const anton = Anton({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-anton' })

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-eb-garamond',
})

export const metadata: Metadata = {
  icons: { icon: withBasePath('/assets/studio-logo.png') },
  title: 'Fiction Pact Studio | Independent Game Studio',
  description:
    'A small, self-funded indie studio making games for the things you’ve always wanted to do. Titles to be announced.',
}

export const viewport: Viewport = {
  themeColor: '#fff0d8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${ebGaramond.variable} ${anton.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
