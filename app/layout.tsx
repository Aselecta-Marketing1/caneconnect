import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CaneConnect AI — University of Miami Alumni Network',
  description: 'AI-powered alumni matching for University of Miami students.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
