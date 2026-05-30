import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import '../globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { TervicaNavigator } from '@/components/navigator/TervicaNavigator'
import { RevealScript } from '@/components/layout/RevealScript'

export const metadata: Metadata = {
  title: { template: '%s | Tervica', default: 'Tervica — Energie · Information · Harmonie' },
  description: 'Ganzheitliches Harmonisierungssystem für Ihren Lebensraum. Torveon-Generatoren stellen das natürliche Gleichgewicht Ihrer Umgebung wieder her.',
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'de' | 'en' | 'ru' | 'ja')) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ background: '#0a0905', color: '#f5f0e8' }} className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navigation />
          <main>{children}</main>
          <Footer />
          <TervicaNavigator />
          <RevealScript />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
