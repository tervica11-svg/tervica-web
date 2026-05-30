'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '@/lib/products'

const CATEGORIES = [
  { id: 'haus',       label: 'Haus & Gebäude' },
  { id: 'wasser',     label: 'Wasser & Energie' },
  { id: 'raum',       label: 'Großraum & Gewerbe' },
  { id: 'mobil',      label: 'Fahrzeug' },
  { id: 'flex',       label: 'Flex · Persönlich' },
]

export default function ProduktePage() {
  const locale = useLocale()

  return (
    <div style={{ minHeight: '100vh', background: '#0a0905', paddingTop: '120px' }}>

      {/* Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px 80px' }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '20px'
        }}>
          Das Torveon-Ökosystem
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2.4rem, 5vw, 4.8rem)', lineHeight: 1.1,
          color: '#f5f0e8', marginBottom: '24px'
        }}>
          Jedes System hat seine Lösung
        </h1>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', lineHeight: 1.7,
          color: 'rgba(245,240,232,.4)', maxWidth: '560px'
        }}>
          Vom Smartphone bis zum gesamten Gebäude — präzise abgestimmt auf jede Belastungsquelle. Nicht Schutz, sondern Wiederherstellung.
        </p>
      </div>

      {/* Product grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
        {PRODUCTS.map((p, i) => (
          <Link
            key={p.slug}
            href={`/${locale}/produkte/${p.slug}`}
            style={{ textDecoration: 'none', display: 'block', position: 'relative', overflow: 'hidden', aspectRatio: '4/3' }}
          >
            <img
              src={p.img}
              alt={p.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72, transition: 'opacity .5s, transform .7s' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLImageElement; el.style.opacity = '1'; el.style.transform = 'scale(1.04)' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLImageElement; el.style.opacity = '0.72'; el.style.transform = 'scale(1)' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(10,9,5,.95) 0%, rgba(10,9,5,.1) 55%, transparent 100%)'
            }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px 32px' }}>
              <p style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.5rem', letterSpacing: '.4em', textTransform: 'uppercase',
                color: '#c8a05a', marginBottom: '8px'
              }}>
                {p.name}
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 400, fontSize: '1.05rem', color: 'rgba(245,240,232,.75)',
                marginBottom: '6px', lineHeight: 1.3
              }}>
                {p.tagline}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 300, fontSize: '1.15rem', color: '#c8a05a'
                }}>
                  {p.price}
                </p>
                <ArrowRight size={12} color="rgba(200,160,90,.5)" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* CTA section */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '100px 52px', textAlign: 'center' }}>
        <div style={{ width: '1px', height: '60px', background: 'rgba(200,160,90,.2)', margin: '0 auto 40px' }} />
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1.4rem, 2.5vw, 2.2rem)', lineHeight: 1.4,
          color: 'rgba(245,240,232,.6)', marginBottom: '12px'
        }}>
          Nicht sicher, welches Gerät passt?
        </p>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontSize: '1.1rem',
          color: 'rgba(245,240,232,.3)', marginBottom: '36px'
        }}>
          Die Objektanalyse findet in 3 Minuten die richtige Kombination für Ihre Situation.
        </p>
        <Link href={`/${locale}/objektanalyse`} style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 400,
          fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
          color: '#0a0905', background: '#c8a05a',
          padding: '15px 48px', textDecoration: 'none',
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          transition: 'background .3s'
        }}
        onMouseEnter={e => (e.currentTarget.style.background = '#e8c878')}
        onMouseLeave={e => (e.currentTarget.style.background = '#c8a05a')}>
          Objektanalyse starten <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  )
}
