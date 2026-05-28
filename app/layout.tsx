import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Noctus Company | Transformamos empresas em máquinas de clientes',
  description: 'A Noctus Company une marketing, tecnologia e automação para trazer mais clientes, agendamentos e vendas para seu negócio. Tráfego pago, automação inteligente e landing pages.',
  keywords: ['marketing digital', 'automação', 'tráfego pago', 'landing pages', 'geração de leads', 'n8n', 'meta ads', 'google ads'],
  authors: [{ name: 'Noctus Company' }],
  openGraph: {
    title: 'Noctus Company | Transformamos empresas em máquinas de clientes',
    description: 'Marketing, tecnologia e automação para seu negócio crescer.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noctus Company',
    description: 'Marketing, tecnologia e automação para seu negócio crescer.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
