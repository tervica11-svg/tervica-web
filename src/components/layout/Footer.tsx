'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

export function Footer() {
  const t = useTranslations('footer')
  const locale = useLocale()

  const linkStyle = {
    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
    fontSize: '.62rem', letterSpacing: '.2em', textTransform: 'uppercase' as const,
    color: 'rgba(245,240,232,.3)', textDecoration: 'none',
    transition: 'color .3s', display: 'block', marginBottom: '16px'
  }

  return (
    <footer style={{ background: '#0a0905', borderTop: '1px solid rgba(200,160,90,.08)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 52px 48px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '60px', marginBottom: '64px' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.72rem', letterSpacing: '.48em', textTransform: 'uppercase',
                color: '#c8a05a', marginBottom: '6px'
              }}>
                TERVICA
              </div>
              <div style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase',
                color: 'rgba(200,160,90,.4)'
              }}>
                Energie · Information · Harmonie
              </div>
            </div>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontSize: '.95rem', lineHeight: 1.7,
              color: 'rgba(245,240,232,.25)', maxWidth: '280px'
            }}>
              {t('disclaimer')}
            </p>
          </div>

          {/* System */}
          <div>
            <p style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 300, fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'rgba(200,160,90,.4)', marginBottom: '24px' }}>
              System
            </p>
            {['harmonisierung', 'objektanalyse', 'wissenschaft'].map(slug => (
              <Link key={slug} href={`/${locale}/${slug}`} style={linkStyle}
                onMouseEnter={e => (e.currentTarget.style.color = '#c8a05a')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,.3)')}>
                {slug.charAt(0).toUpperCase() + slug.slice(1)}
              </Link>
            ))}
          </div>

          {/* Torveon */}
          <div>
            <p style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 300, fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'rgba(200,160,90,.4)', marginBottom: '24px' }}>
              Torveon
            </p>
            {['Terra', 'Flow', 'Menhir', 'Motion', 'R-Flex', 'Flex-Serie'].map(p => (
              <Link key={p} href={`/${locale}/produkte`} style={linkStyle}
                onMouseEnter={e => (e.currentTarget.style.color = '#c8a05a')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,.3)')}>
                {p}
              </Link>
            ))}
          </div>

          {/* Partner */}
          <div>
            <p style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 300, fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'rgba(200,160,90,.4)', marginBottom: '24px' }}>
              Partner
            </p>
            {[
              { href: `/${locale}/partner`, label: 'Partner werden' },
              { href: `/${locale}/partner/dashboard`, label: 'Partner-Login' },
              { href: `/${locale}/unternehmen`, label: 'Über Tervica' },
            ].map(l => (
              <Link key={l.href} href={l.href} style={linkStyle}
                onMouseEnter={e => (e.currentTarget.style.color = '#c8a05a')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,.3)')}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(200,160,90,.06)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <p style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 300, fontSize: '.55rem', letterSpacing: '.2em', color: 'rgba(245,240,232,.2)' }}>
            {t('legal')}
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            {['Datenschutz', 'Impressum', 'AGB'].map(l => (
              <Link key={l} href="#" style={{ ...linkStyle, marginBottom: 0 }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,.5)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,.3)')}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
