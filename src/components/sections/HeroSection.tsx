'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  const t = useTranslations('hero')
  const locale = useLocale()

  return (
    <section style={{
      position: 'relative', height: '100vh', minHeight: '680px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Terra product photo as hero — dark earth, golden light */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="/products/terra.jpg"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        {/* Multi-layer dark overlay — keep golden light, kill the noise */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,9,5,.55) 0%, rgba(10,9,5,.25) 40%, rgba(10,9,5,.70) 80%, rgba(10,9,5,1) 100%)'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 20%, rgba(10,9,5,.5) 100%)'
        }} />
      </div>

      {/* Content — centered over the glowing device */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center', padding: '0 24px', maxWidth: '900px', width: '100%'
      }}>

        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.55em', color: '#c8a05a',
          textTransform: 'uppercase', marginBottom: '36px',
          animation: 'fadeUp 1s ease .3s both'
        }}>
          {t('eyebrow')}
        </p>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2.8rem, 6vw, 5.8rem)', lineHeight: 1.06,
          color: '#f5f0e8', marginBottom: '28px',
          animation: 'fadeUp 1.1s ease .55s both',
          textShadow: '0 2px 40px rgba(10,9,5,.6)'
        }}>
          {t('title')}
        </h1>

        {/* Gold line */}
        <div style={{
          width: '48px', height: '1px', background: '#c8a05a',
          margin: '0 auto 28px',
          animation: 'fadeUp 1s ease .7s both'
        }} />

        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', letterSpacing: '.04em',
          color: 'rgba(245,240,232,.65)', marginBottom: '56px',
          animation: 'fadeUp 1.1s ease .8s both'
        }}>
          {t('subtitle')}
        </p>

        <div style={{
          display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap',
          animation: 'fadeUp 1s ease 1s both'
        }}>
          <Link
            href={`/${locale}/objektanalyse`}
            style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 400,
              fontSize: '.63rem', letterSpacing: '.28em', textTransform: 'uppercase',
              color: '#0a0905', background: '#c8a05a',
              padding: '16px 48px', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              transition: 'background .3s, transform .2s'
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#e8c878'; el.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#c8a05a'; el.style.transform = 'none' }}
          >
            {t('cta_primary')} <ArrowRight size={12} />
          </Link>
          <Link
            href={`/${locale}/harmonisierung`}
            style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 400,
              fontSize: '.63rem', letterSpacing: '.28em', textTransform: 'uppercase',
              color: 'rgba(245,240,232,.75)', border: '1px solid rgba(200,160,90,.35)',
              padding: '16px 48px', textDecoration: 'none',
              transition: 'border-color .3s, color .3s'
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(200,160,90,.8)'; el.style.color = '#f5f0e8' }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(200,160,90,.35)'; el.style.color = 'rgba(245,240,232,.75)' }}
          >
            {t('cta_secondary')}
          </Link>
        </div>

        <p style={{
          marginTop: '52px',
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.52rem', letterSpacing: '.5em', textTransform: 'uppercase',
          color: 'rgba(200,160,90,.3)',
          animation: 'fadeUp 1s ease 1.2s both'
        }}>
          Energie · Information · Harmonie
        </p>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
        animation: 'fadeUp 1s ease 1.8s both', zIndex: 2
      }}>
        <span style={{
          fontFamily: 'system-ui, sans-serif', fontSize: '.48rem',
          letterSpacing: '.4em', textTransform: 'uppercase', color: 'rgba(200,160,90,.3)'
        }}>scroll</span>
        <div style={{
          width: '1px', height: '44px',
          background: 'linear-gradient(to bottom, #8a6830, transparent)',
          animation: 'linePulse 2s ease-in-out infinite'
        }} />
      </div>
    </section>
  )
}
