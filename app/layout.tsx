import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LoopMind - The Memory OS for AI Agents',
  description: 'LoopMind brings together continuous learning memory and an enterprise-grade framework for building, serving, and deploying agents that remember, learn, and improve.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}

