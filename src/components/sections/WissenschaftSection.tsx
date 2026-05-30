'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function WissenschaftSection() {
  const t = useTranslations('wissenschaft')
  const locale = useLocale()
  const stats = t.raw('stats') as { value: string; label: string }[]

  return (
    <section style={{ background: '#0a0905', padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Faint background image */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=2000&q=70"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.06 }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,9,5,1) 35%, rgba(10,9,5,.6) 100%)' }} />
      </div>

      <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px', position: 'relative', zIndex: 1 }}>
        <div className="mob-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>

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
              fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', lineHeight: 1.15,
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
              {t('subtitle')}
            </p>
            <div className="reveal d3">
              <Link
                href={`/${locale}/wissenschaft`}
                style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 400,
                  fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
                  color: '#c8a05a', border: '1px solid rgba(200,160,90,.35)',
                  padding: '14px 36px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  transition: 'background .3s, color .3s'
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#c8a05a'; el.style.color = '#0a0905' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = '#c8a05a' }}
              >
                {t('cta')}
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right — stat grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
            {stats.map((stat, i) => (
              <div key={stat.label} className={`reveal d${i + 1}`} style={{
                background: 'rgba(30,24,16,.5)',
                borderTop: '1px solid rgba(200,160,90,.12)',
                padding: '44px 36px',
                transition: 'border-color .3s'
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.35)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.12)')}
              >
                <div style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
                  fontSize: 'clamp(2.4rem, 3.5vw, 3.4rem)', color: '#c8a05a',
                  lineHeight: 1, marginBottom: '12px'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.6rem', letterSpacing: '.25em', textTransform: 'uppercase',
                  color: 'rgba(245,240,232,.4)'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
