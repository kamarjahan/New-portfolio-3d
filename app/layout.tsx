import React from 'react';
import './globals.css'
import { Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'

// Using Space Grotesk for a more tech/modern feel
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] })

export const metadata = {
  title: 'Kamar Jahan | Finance & Tech Portfolio',
  description: 'Future CA & Full Stack Developer Portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={spaceGrotesk.className}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}