import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Home VPN Access',
  description: 'Acesse seu Wi-Fi doméstico remotamente com VPN segura',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="font-inter antialiased">{children}</body>
    </html>
  )
}
