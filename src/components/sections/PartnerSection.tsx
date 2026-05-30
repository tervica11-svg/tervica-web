'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function PartnerSection() {
  const t = useTranslations('partner')
  const locale = useLocale()
  const tiers = t.raw('tiers') as { name: string; commission: string; desc: string }[]

  return (
    <section style={{ background: '#13100a', padding: '120px 0' }}>
      <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px' }}>
        <div className="mob-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>

          {/* Left */}
          <div>
            <p className="reveal" style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '28px'
            }}>
              {t('eyebrow')}
            </p>
            <h2 className="reveal d1" style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', lineHeight: 1.1,
              color: '#f5f0e8', marginBottom: '24px'
            }}>
              {t('title')}
            </h2>
            <p className="reveal d2" style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontWeight: 300,
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', lineHeight: 1.8,
              color: 'rgba(245,240,232,.5)', marginBottom: '48px'
            }}>
              {t('text')}
            </p>
            <div className="reveal d3">
              <Link
                href={`/${locale}/partner`}
                style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 400,
                  fontSize: '.65rem', letterSpacing: '.28em', textTransform: 'uppercase',
                  color: '#0a0905', background: '#c8a05a',
                  padding: '16px 44px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  transition: 'background .3s, transform .2s'
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#e8c878'; el.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#c8a05a'; el.style.transform = 'none' }}
              >
                {t('cta')} <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right — tier grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
            {tiers.map((tier, i) => (
              <div
                key={tier.name}
                className={`reveal d${i + 1}`}
                style={{
                  background: tier.name === 'Diamond' ? 'rgba(200,160,90,.08)' : 'rgba(30,24,16,.6)',
                  borderTop: tier.name === 'Diamond'
                    ? '1px solid rgba(200,160,90,.45)'
                    : '1px solid rgba(200,160,90,.1)',
                  padding: '40px 32px'
                }}
              >
                <p style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.55rem', letterSpacing: '.4em', textTransform: 'uppercase',
                  color: '#c8a05a', opacity: tier.name === 'Diamond' ? 1 : 0.55,
                  marginBottom: '16px'
                }}>
                  {tier.name}
                </p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
                  fontSize: '2.8rem', lineHeight: 1, color: '#f5f0e8',
                  marginBottom: '10px'
                }}>
                  {tier.commission}
                </p>
                <p style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.6rem', letterSpacing: '.15em',
                  color: 'rgba(245,240,232,.35)'
                }}>
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
