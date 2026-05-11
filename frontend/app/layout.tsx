import type { Metadata } from 'next'
import { Space_Grotesk, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'DT Handel & Consulting GmbH — Verlässliche IT-Lösungen',
  description:
    'Wir begleiten Unternehmen auf ihrem Weg der digitalen Transformation — mit tiefer Expertise im Microsoft-Ökosystem, skalierbarer Cloud-Infrastruktur und Software, die wirklich Zeit spart.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      className={`${spaceGrotesk.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
