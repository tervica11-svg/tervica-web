'use client'

import { useTranslations } from 'next-intl'

export function SystemSection() {
  const t = useTranslations('system')
  const pillars = t.raw('pillars') as { title: string; desc: string }[]

  return (
    <section style={{ background: '#13100a', padding: '120px 0' }}>
      <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px' }}>

        {/* Top label */}
        <p className="reveal" style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '28px'
        }}>
          {t('eyebrow')}
        </p>

        {/* Headline */}
        <h2 className="reveal d1" style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2.4rem, 4.5vw, 4.2rem)', lineHeight: 1.1,
          color: '#f5f0e8', marginBottom: '64px',
          maxWidth: '640px'
        }}>
          {t('title')}
        </h2>

        <div className="mob-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
          {/* Left — body text */}
          <div>
            <p className="reveal d2" style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontWeight: 300,
              fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', lineHeight: 1.75,
              color: 'rgba(245,240,232,.55)', marginBottom: '56px'
            }}>
              {t('text')}
            </p>

            {/* Pillars */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px 40px' }}>
              {pillars.map((pillar, i) => (
                <div key={pillar.title} className={`reveal d${i + 2}`} style={{ borderTop: '1px solid rgba(200,160,90,.15)', paddingTop: '20px' }}>
                  <span style={{
                    fontFamily: 'system-ui, sans-serif', fontSize: '.55rem',
                    letterSpacing: '.4em', color: '#c8a05a', opacity: 0.6,
                    display: 'block', marginBottom: '10px'
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <strong style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400, fontSize: '1.1rem', color: '#f5f0e8',
                    display: 'block', marginBottom: '6px'
                  }}>
                    {pillar.title}
                  </strong>
                  <span style={{ fontSize: '.9rem', color: 'rgba(245,240,232,.4)', lineHeight: 1.6 }}>
                    {pillar.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="reveal d2" style={{ position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=900&q=85"
              alt="Harmonisierung"
              style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', opacity: 0.65 }}
            />
            {/* Gold ring overlay */}
            <svg viewBox="0 0 400 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.25 }}>
              <circle cx="200" cy="200" r="140" fill="none" stroke="#c8a05a" strokeWidth="0.8"/>
              <circle cx="200" cy="200" r="90" fill="none" stroke="#c8a05a" strokeWidth="0.5"/>
            </svg>
            {/* Badge */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '28px 32px',
              background: 'linear-gradient(to top, rgba(10,9,5,.95) 0%, transparent 100%)'
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic', fontSize: '1.1rem',
                color: 'rgba(245,240,232,.6)', letterSpacing: '.05em'
              }}>
                Tervica Harmonisierungssystem
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
