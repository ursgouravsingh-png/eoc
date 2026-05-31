import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AC-EOS — Aqua Colloids Enterprise Operating System',
  description: 'Unified AI-powered business, research, productivity, and life management platform for Kumar Gourav — Aqua Colloids.',
  keywords: ['hydrocolloids', 'enterprise', 'ERP', 'CRM', 'food technology', 'research management'],
  authors: [{ name: 'Kumar Gourav' }],
  robots: 'noindex, nofollow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`} style={{ background: '#0a0f1e' }}>
        {children}
      </body>
    </html>
  )
}
