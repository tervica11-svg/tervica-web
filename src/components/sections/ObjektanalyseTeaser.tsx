'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function ObjektanalyseTeaser() {
  const t = useTranslations('objektanalyse')
  const locale = useLocale()

  return (
    <section style={{ background: '#13100a', padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Subtle circle */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <svg width="700" height="700" viewBox="0 0 700 700" style={{ opacity: 0.04 }}>
          <circle cx="350" cy="350" r="320" fill="none" stroke="#c8a05a" strokeWidth="1"/>
          <circle cx="350" cy="350" r="240" fill="none" stroke="#c8a05a" strokeWidth="0.7"/>
          <circle cx="350" cy="350" r="160" fill="none" stroke="#c8a05a" strokeWidth="0.5"/>
          <line x1="30" y1="350" x2="670" y2="350" stroke="#c8a05a" strokeWidth="0.4"/>
          <line x1="350" y1="30" x2="350" y2="670" stroke="#c8a05a" strokeWidth="0.4"/>
        </svg>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 52px', textAlign: 'center', position: 'relative', zIndex: 1 }}>

        <p className="reveal" style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '28px'
        }}>
          {t('eyebrow')}
        </p>

        <h2 className="reveal d1" style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2.4rem, 5vw, 4.8rem)', lineHeight: 1.1,
          color: '#f5f0e8', marginBottom: '24px'
        }}>
          {t('title')}
        </h2>

        <p className="reveal d2" style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)', letterSpacing: '.05em',
          color: 'rgba(245,240,232,.5)', marginBottom: '60px'
        }}>
          {t('subtitle')}
        </p>

        {/* Steps */}
        <div className="reveal d2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '60px', flexWrap: 'wrap' }}>
          {(['building', 'stressors', 'symptoms', 'result'] as const).map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 20px' }}>
                <span style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 400,
                  fontSize: '.55rem', letterSpacing: '.2em',
                  color: '#c8a05a', border: '1px solid rgba(200,160,90,.3)',
                  width: '28px', height: '28px',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {i + 1}
                </span>
                <span style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase',
                  color: 'rgba(245,240,232,.5)'
                }}>
                  {t(`steps.${step}`)}
                </span>
              </div>
              {i < 3 && <div style={{ width: '32px', height: '1px', background: 'rgba(200,160,90,.2)' }} />}
            </div>
          ))}
        </div>

        <div className="reveal d3">
          <Link
            href={`/${locale}/objektanalyse`}
            style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 400,
              fontSize: '.65rem', letterSpacing: '.28em', textTransform: 'uppercase',
              color: '#0a0905', background: '#c8a05a',
              padding: '16px 52px', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              transition: 'background .3s, transform .2s'
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#e8c878'; el.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#c8a05a'; el.style.transform = 'none' }}
          >
            {t('cta')}
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )
}
