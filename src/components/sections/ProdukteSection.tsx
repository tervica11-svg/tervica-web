'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const products = [
  { slug: 'terra',  name: 'Torveon Terra',  sub: 'Haus · Geopathogene Zonen', img: '/products/terra.jpg',  price: '210 €' },
  { slug: 'flow',   name: 'Torveon Flow',   sub: 'Wasser · Heizung · Solar',  img: '/products/flow.jpg',   price: '168 €' },
  { slug: 'menhir', name: 'Torveon Menhir', sub: 'Großräume · Gewerbe',       img: '/products/menhir.jpg', price: '420 €' },
  { slug: 'motion', name: 'Torveon Motion', sub: 'Fahrzeug · Unterwegs',      img: '/products/motion.jpg', price: '97 €' },
  { slug: 'rflex',  name: 'Torveon R-Flex', sub: 'Smartphone · Mobiltelefon', img: '/products/rflex.jpg',  price: '63 €' },
  { slug: 'flex',   name: 'Torveon Flex',   sub: 'Serie S · M · L · X',      img: '/products/flex.jpg',   price: 'ab 31 €' },
]

export function ProdukteSection() {
  const t = useTranslations('produkte')
  const locale = useLocale()

  return (
    <section style={{ background: '#0a0905', padding: '120px 0 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
          <div>
            <p className="reveal" style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '20px'
            }}>
              {t('eyebrow')}
            </p>
            <h2 className="reveal d1" style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', lineHeight: 1.1, color: '#f5f0e8'
            }}>
              {t('title')}
            </h2>
          </div>
          <Link href={`/${locale}/produkte`} style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.28em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.45)', textDecoration: 'none',
            display: 'flex', alignItems: 'center', gap: '8px', transition: 'color .3s'
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#c8a05a')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,160,90,.45)')}>
            {t('cta')} <ArrowRight size={11} />
          </Link>
        </div>
        <p className="reveal d2" style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', lineHeight: 1.7,
          color: 'rgba(245,240,232,.38)', marginBottom: '52px', maxWidth: '500px'
        }}>
          {t('subtitle')}
        </p>
      </div>

      {/* Full-width product grid — 3 columns, 2 rows */}
      <div className="mob-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
        {products.map((p, i) => (
          <Link
            key={p.slug}
            href={`/${locale}/produkte/${p.slug}`}
            className={`reveal d${(i % 3) + 1}`}
            style={{ textDecoration: 'none', display: 'block', position: 'relative', overflow: 'hidden', aspectRatio: '4/3' }}
          >
            <img
              src={p.img}
              alt={p.name}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                opacity: 0.75, transition: 'opacity .5s, transform .7s'
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.opacity = '1'; el.style.transform = 'scale(1.04)' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.opacity = '0.75'; el.style.transform = 'scale(1)' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(10,9,5,.92) 0%, rgba(10,9,5,.1) 55%, transparent 100%)'
            }} />
            {/* Gold top border on hover */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: '1px', background: '#c8a05a', opacity: 0,
              transition: 'opacity .3s'
            }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 28px' }}>
              <p style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.52rem', letterSpacing: '.4em', textTransform: 'uppercase',
                color: '#c8a05a', marginBottom: '8px'
              }}>
                {p.name}
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 400, fontSize: '1.05rem', color: 'rgba(245,240,232,.7)',
                marginBottom: '6px'
              }}>
                {p.sub}
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 300, fontSize: '1.1rem', color: '#c8a05a'
              }}>
                {p.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
