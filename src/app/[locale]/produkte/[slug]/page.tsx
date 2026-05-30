'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PRODUCTS, getProduct } from '@/lib/products'
import { use } from 'react'

export default function ProduktDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const locale = useLocale()
  const product = getProduct(slug)

  if (!product) notFound()

  const others = PRODUCTS.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <div style={{ minHeight: '100vh', background: '#0a0905' }}>

      {/* Hero — full width image */}
      <div style={{ position: 'relative', height: '70vh', minHeight: '480px', overflow: 'hidden' }}>
        <img
          src={product.img}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(10,9,5,.85) 0%, rgba(10,9,5,.3) 60%, rgba(10,9,5,.55) 100%)'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,9,5,.6) 0%, transparent 20%, transparent 75%, rgba(10,9,5,1) 100%)'
        }} />

        {/* Back link */}
        <Link href={`/${locale}/produkte`} style={{
          position: 'absolute', top: '100px', left: '52px',
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase',
          color: 'rgba(200,160,90,.6)', textDecoration: 'none',
          display: 'flex', alignItems: 'center', gap: '8px',
          transition: 'color .3s'
        }}>
          <ArrowLeft size={10} /> Alle Produkte
        </Link>

        {/* Product title */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0,
          padding: '0 52px 60px', maxWidth: '700px'
        }}>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.58rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: '#c8a05a', marginBottom: '16px'
          }}>
            {product.name}
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
            fontSize: 'clamp(2rem, 4vw, 4rem)', lineHeight: 1.15,
            color: '#f5f0e8', marginBottom: '0'
          }}>
            {product.tagline}
          </h1>
        </div>

        {/* Price badge */}
        <div style={{
          position: 'absolute', bottom: '60px', right: '52px',
          textAlign: 'right'
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
            fontSize: 'clamp(2rem, 3vw, 3rem)', color: '#c8a05a'
          }}>
            {product.price}
          </p>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.5rem', letterSpacing: '.3em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.4)'
          }}>
            inkl. MwSt.
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 52px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>

          {/* Left: description */}
          <div>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)', lineHeight: 1.8,
              color: 'rgba(245,240,232,.75)', marginBottom: '40px'
            }}>
              {product.description}
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontWeight: 300,
              fontSize: '1.05rem', lineHeight: 1.8,
              color: 'rgba(245,240,232,.45)', marginBottom: '52px'
            }}>
              {product.details}
            </p>

            {/* Tech line */}
            <div style={{
              borderTop: '1px solid rgba(200,160,90,.12)',
              paddingTop: '24px', marginBottom: '52px'
            }}>
              <p style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.52rem', letterSpacing: '.3em', textTransform: 'uppercase',
                color: 'rgba(200,160,90,.45)', marginBottom: '8px'
              }}>Technologie</p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '1rem', color: 'rgba(245,240,232,.5)'
              }}>
                {product.technique}
              </p>
            </div>

            {/* Size */}
            <div style={{
              borderTop: '1px solid rgba(200,160,90,.12)',
              paddingTop: '24px', marginBottom: '52px'
            }}>
              <p style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.52rem', letterSpacing: '.3em', textTransform: 'uppercase',
                color: 'rgba(200,160,90,.45)', marginBottom: '8px'
              }}>Abmessungen</p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '1rem', color: 'rgba(245,240,232,.5)'
              }}>
                {product.size}
              </p>
            </div>

            {/* CTA */}
            <a href="mailto:info@tervica.de" style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 400,
              fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
              color: '#0a0905', background: '#c8a05a',
              padding: '15px 48px', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              transition: 'background .3s'
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#e8c878')}
            onMouseLeave={e => (e.currentTarget.style.background = '#c8a05a')}>
              Bestellen · {product.price} <ArrowRight size={11} />
            </a>
          </div>

          {/* Right: for what / use cases */}
          <div>
            <p style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.58rem', letterSpacing: '.4em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '28px'
            }}>
              Wofür geeignet
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '60px' }}>
              {product.forWhat.map(item => (
                <div key={item} style={{
                  background: 'rgba(30,24,16,.5)',
                  border: '1px solid rgba(200,160,90,.08)',
                  padding: '18px 24px',
                  display: 'flex', alignItems: 'center', gap: '16px'
                }}>
                  <div style={{
                    width: '4px', height: '4px',
                    background: '#c8a05a', flexShrink: 0
                  }} />
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.1rem', color: 'rgba(245,240,232,.7)'
                  }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Objektanalyse promo */}
            <div style={{
              background: 'rgba(200,160,90,.05)',
              border: '1px solid rgba(200,160,90,.15)',
              padding: '32px 28px'
            }}>
              <p style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.52rem', letterSpacing: '.3em', textTransform: 'uppercase',
                color: '#c8a05a', marginBottom: '14px'
              }}>
                Nicht sicher?
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
                fontSize: '1.1rem', lineHeight: 1.6,
                color: 'rgba(245,240,232,.55)', marginBottom: '24px'
              }}>
                Die Objektanalyse zeigt Ihnen in 3 Minuten, welche Kombination für Ihre Situation optimal ist.
              </p>
              <Link href={`/${locale}/objektanalyse`} style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.55rem', letterSpacing: '.25em', textTransform: 'uppercase',
                color: 'rgba(200,160,90,.6)', textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: '8px',
                borderBottom: '1px solid rgba(200,160,90,.2)',
                paddingBottom: '2px', width: 'fit-content',
                transition: 'color .3s'
              }}>
                Analyse starten <ArrowRight size={9} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Other products */}
      <div style={{ borderTop: '1px solid rgba(200,160,90,.08)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 52px 40px' }}>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.58rem', letterSpacing: '.4em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.4)', marginBottom: '40px'
          }}>
            Weitere Torveon-Geräte
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
          {others.map(p => (
            <Link
              key={p.slug}
              href={`/${locale}/produkte/${p.slug}`}
              style={{ textDecoration: 'none', display: 'block', position: 'relative', overflow: 'hidden', aspectRatio: '4/3' }}
            >
              <img
                src={p.img}
                alt={p.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.65, transition: 'opacity .5s, transform .7s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLImageElement; el.style.opacity = '1'; el.style.transform = 'scale(1.04)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLImageElement; el.style.opacity = '0.65'; el.style.transform = 'scale(1)' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(10,9,5,.92) 0%, transparent 60%)'
              }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px' }}>
                <p style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.5rem', letterSpacing: '.35em', textTransform: 'uppercase',
                  color: '#c8a05a', marginBottom: '6px'
                }}>{p.name}</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '.95rem', color: 'rgba(245,240,232,.6)'
                }}>{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
