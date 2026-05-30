'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

const TIERS = [
  {
    name: 'Starter',
    commission: '10 %',
    threshold: 'Einstieg',
    perks: ['Persönlicher Referral-Link', 'Partner-Dashboard', 'Produktmaterialien'],
    highlight: false,
  },
  {
    name: 'Silver',
    commission: '13 %',
    threshold: 'ab 5 Empfehlungen',
    perks: ['Alles aus Starter', 'Monatlicher Report', 'Priority Support'],
    highlight: false,
  },
  {
    name: 'Gold',
    commission: '16 %',
    threshold: 'ab 20 Empfehlungen',
    perks: ['Alles aus Silver', 'Individuelle Materialien', 'Co-Branding möglich'],
    highlight: false,
  },
  {
    name: 'Diamond',
    commission: '20 %',
    threshold: 'ab 50 Empfehlungen',
    perks: ['Alles aus Gold', 'Direkter Ansprechpartner', 'Exklusive Konditionen'],
    highlight: true,
  },
]

const STEPS = [
  { n: '01', title: 'Registrierung', desc: 'Formular ausfüllen, Referral-Link erhalten. Kein Startkapital, keine Mindestabnahme.' },
  { n: '02', title: 'Empfehlung', desc: 'Sie teilen Ihren persönlichen Link. Jede darüber getätigte Bestellung wird Ihnen zugeordnet.' },
  { n: '03', title: 'Provision', desc: 'Monatliche Auszahlung auf Ihr Konto. Transparent, nachvollziehbar, pünktlich.' },
  { n: '04', title: 'Aufstieg', desc: 'Mit jeder Empfehlung steigen Sie auf. Diamond erreichen Sie bei 50 erfolgreichen Empfehlungen.' },
]

export default function PartnerPage() {
  const locale = useLocale()

  return (
    <div style={{ minHeight: '100vh', background: '#0a0905', paddingTop: '120px' }}>

      {/* Header */}
      <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px 80px' }}>
        <Link href={`/${locale}`} style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase',
          color: 'rgba(200,160,90,.4)', textDecoration: 'none',
          display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '40px'
        }}>
          <ArrowLeft size={10} /> Zurück
        </Link>

        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '20px'
        }}>
          Partnerprogramm
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2.4rem, 5vw, 5rem)', lineHeight: 1.05,
          color: '#f5f0e8', marginBottom: '24px'
        }}>
          Aufbau.<br /><em>Nicht Verkauf.</em>
        </h1>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontSize: 'clamp(1rem, 1.6vw, 1.3rem)',
          lineHeight: 1.75, color: 'rgba(245,240,232,.45)',
          maxWidth: '580px'
        }}>
          Das Tervica-Partnerprogramm ist kein klassisches Affiliate-System. Es ist ein strukturiertes Aufbauprogramm für Menschen, die an die Technologie glauben und eine nachhaltige Einkommensquelle aufbauen möchten.
        </p>
      </div>

      {/* Tiers */}
      <div style={{ borderTop: '1px solid rgba(200,160,90,.08)' }}>
        <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 52px' }}>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.5)', marginBottom: '48px'
          }}>
            Provisionsstruktur
          </p>
          <div className="mob-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' }}>
            {TIERS.map(tier => (
              <div key={tier.name} style={{
                background: tier.highlight ? 'rgba(200,160,90,.09)' : 'rgba(30,24,16,.6)',
                borderTop: `1px solid ${tier.highlight ? 'rgba(200,160,90,.5)' : 'rgba(200,160,90,.1)'}`,
                padding: '44px 32px',
                display: 'flex', flexDirection: 'column', gap: '24px'
              }}>
                <div>
                  <p style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.52rem', letterSpacing: '.4em', textTransform: 'uppercase',
                    color: tier.highlight ? '#c8a05a' : 'rgba(200,160,90,.5)',
                    marginBottom: '16px'
                  }}>{tier.name}</p>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
                    fontSize: '3.2rem', lineHeight: 1, color: '#f5f0e8', marginBottom: '8px'
                  }}>{tier.commission}</p>
                  <p style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.55rem', letterSpacing: '.2em',
                    color: 'rgba(245,240,232,.3)'
                  }}>{tier.threshold}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {tier.perks.map(perk => (
                    <div key={perk} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <Check size={10} color={tier.highlight ? '#c8a05a' : 'rgba(200,160,90,.4)'} style={{ flexShrink: 0, marginTop: '4px' }} />
                      <p style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: '.95rem', color: 'rgba(245,240,232,.5)', lineHeight: 1.4
                      }}>{perk}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ background: '#13100a', borderTop: '1px solid rgba(200,160,90,.08)' }}>
        <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 52px' }}>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.5)', marginBottom: '48px'
          }}>
            Wie es funktioniert
          </p>
          <div className="mob-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' }}>
            {STEPS.map(step => (
              <div key={step.n} style={{
                background: 'rgba(10,9,5,.4)', padding: '40px 32px',
                borderTop: '1px solid rgba(200,160,90,.1)'
              }}>
                <p style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.55rem', letterSpacing: '.4em', color: '#c8a05a',
                  opacity: 0.5, marginBottom: '20px'
                }}>{step.n}</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 400, fontSize: '1.2rem', color: '#f5f0e8', marginBottom: '14px'
                }}>{step.title}</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic', fontSize: '.95rem',
                  color: 'rgba(245,240,232,.4)', lineHeight: 1.7
                }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signup form placeholder */}
      <div className="mob-pad" style={{ maxWidth: '720px', margin: '0 auto', padding: '100px 52px' }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '20px', textAlign: 'center'
        }}>
          Partner werden
        </p>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', lineHeight: 1.2,
          color: '#f5f0e8', marginBottom: '12px', textAlign: 'center'
        }}>
          Bereit anzufangen?
        </h2>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontSize: '1.1rem',
          color: 'rgba(245,240,232,.4)', marginBottom: '52px', textAlign: 'center'
        }}>
          Schreiben Sie uns — wir melden uns innerhalb von 24 Stunden.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '24px' }}>
          {(['Ihr Name', 'Ihre E-Mail', 'Wie haben Sie von Tervica erfahren?'] as const).map(placeholder => (
            <input
              key={placeholder}
              placeholder={placeholder}
              style={{
                background: 'rgba(30,24,16,.6)',
                border: '1px solid rgba(200,160,90,.12)',
                padding: '18px 24px',
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '1rem', color: '#f5f0e8',
                outline: 'none', width: '100%',
                transition: 'border-color .3s'
              }}
              onFocus={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.4)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.12)')}
            />
          ))}
        </div>

        <button style={{
          width: '100%',
          fontFamily: 'system-ui, sans-serif', fontWeight: 400,
          fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
          color: '#0a0905', background: '#c8a05a',
          border: 'none', padding: '18px',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
          transition: 'background .3s'
        }}
        onMouseEnter={e => (e.currentTarget.style.background = '#e8c878')}
        onMouseLeave={e => (e.currentTarget.style.background = '#c8a05a')}>
          Anfrage senden <ArrowRight size={11} />
        </button>
      </div>
    </div>
  )
}
