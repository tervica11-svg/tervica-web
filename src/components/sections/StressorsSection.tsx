'use client'

import { useTranslations } from 'next-intl'
import { Wifi, Mountain, Zap, Building2 } from 'lucide-react'

const icons = [Wifi, Mountain, Zap, Building2]

export function StressorsSection() {
  const t = useTranslations('stressors')
  const items = t.raw('items') as { title: string; desc: string }[]

  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Menhir photo — penthouse with cell towers — perfect visual for "invisible threats" */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="/products/menhir.jpg"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(10,9,5,.82)'
        }} />
      </div>

      <div className="mob-pad mob-py-sm" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '120px 52px' }}>

        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <p className="reveal" style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: '#c8a05a', marginBottom: '24px'
          }}>
            {t('eyebrow')}
          </p>
          <h2 className="reveal d1" style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
            fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', lineHeight: 1.15, color: '#f5f0e8'
          }}>
            {t('title')}
          </h2>
        </div>

        <div className="mob-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' }}>
          {items.map((item, i) => {
            const Icon = icons[i]
            return (
              <div
                key={item.title}
                className={`reveal d${i + 1}`}
                style={{
                  background: 'rgba(30,24,16,.75)',
                  borderTop: '1px solid rgba(200,160,90,.15)',
                  padding: '44px 36px',
                  backdropFilter: 'blur(4px)',
                  transition: 'border-color .3s, background .3s'
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(200,160,90,.5)'; el.style.background = 'rgba(30,24,16,.9)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(200,160,90,.15)'; el.style.background = 'rgba(30,24,16,.75)' }}
              >
                <Icon size={18} style={{ color: 'rgba(200,160,90,.5)', marginBottom: '28px' }} />
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 400, fontSize: '1.25rem',
                  color: '#f5f0e8', marginBottom: '14px'
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic', fontSize: '.95rem',
                  color: 'rgba(245,240,232,.4)', lineHeight: 1.7
                }}>
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
