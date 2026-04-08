import type { Metadata, Viewport } from 'next'
import { DM_Sans, Space_Mono } from 'next/font/google'
import { Providers } from '@/components/providers'

import './globals.css'

const _dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const _spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
})

export const metadata: Metadata = {
  title: 'Oddly — Organic Waste Marketplace for Restaurants & Farmers',
  description:
    'Oddly is a digital platform connecting restaurants with local farmers for organic waste redistribution. Post surplus listings, browse by district and type, connect directly.',
}

export const viewport: Viewport = {
  themeColor: '#3a7d5c',
  viewportFit: 'cover',       // enables env(safe-area-inset-*) on iOS notch/home indicator
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_dmSans.variable} ${_spaceMono.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
