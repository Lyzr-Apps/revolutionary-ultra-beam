import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ContentFlow - Multi-Channel Content Marketing',
  description: 'Create SEO-optimized blogs and automatically repurpose them across all platforms',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-slate-950">{children}</body>
    </html>
  )
}
