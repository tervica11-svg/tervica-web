'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const PRINCIPLES = [
  {
    n: '01',
    title: 'Nicht schützen — wiederherstellen',
    body: 'Tervica-Generatoren erzeugen kein künstliches Gegenfeld. Sie erinnern Ihre Umgebung daran, was sie war: ein Ort des natürlichen Gleichgewichts. Der Unterschied ist fundamental — und messbar.',
  },
  {
    n: '02',
    title: 'Präzision vor Pauschalität',
    body: 'Jede Belastungsquelle hat ihre eigene Frequenz. Ein WLAN-Router unterscheidet sich von einer Wasserader — und beide von einem Mobilfunkmast. Torveon-Geräte sind auf spezifische Quellen kalibriert, nicht auf alles auf einmal.',
  },
  {
    n: '03',
    title: 'Zapas Prochnosti — Reservekapazität',
    body: 'Jedes Gerät ist stärker als die aktuelle Belastung. Wenn externe Quellen wachsen — Neuer Mast, neues WLAN-Gerät — arbeitet der Generator aus seiner Reserve. Die verbleibenden 10 % trägt der Organismus selbst: das ist gesund und erwünscht.',
  },
  {
    n: '04',
    title: 'Qualitätstorsionsfelder',
    body: 'Nicht jedes rechtsdrehende Torsionsfeld neutralisiert jeden Stressor. Tervica-Generatoren sind mit 24 spezifischen Informationsmustern kodiert — darunter Frequenzen für Mobilfunk, EM-Felder, geopathogene Zonen und mentale Belastungen.',
  },
]

const PROCESS = [
  { step: 'Analyse', desc: 'Identifikation aller Belastungsquellen — geopathogen, technogen, nachbarschaftlich.' },
  { step: 'Kalibrierung', desc: 'Auswahl des präzise passenden Generators für jede Quelle. Kein Einheitsprodukt.' },
  { step: 'Platzierung', desc: 'Strategische Position im Objekt, ermittelt durch langjährige Praxiserfahrung.' },
  { step: 'Begleitung', desc: 'Kontrolle nach 3 Monaten. Anpassung bei veränderten Bedingungen.' },
]

export default function HarmonisierungPage() {
  const locale = useLocale()

  return (
    <div style={{ minHeight: '100vh', background: '#0a0905', paddingTop: '0' }}>

      {/* Full-height intro */}
      <div style={{ position: 'relative', height: '100vh', minHeight: '600px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <img
          src="/products/terra.jpg"
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(10,9,5,.9) 0%, rgba(10,9,5,.4) 60%, rgba(10,9,5,.7) 100%)'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,9,5,.5) 0%, transparent 30%, transparent 70%, rgba(10,9,5,1) 100%)'
        }} />

        <div className="mob-pad" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '0 52px', width: '100%' }}>
          <Link href={`/${locale}`} style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.5)', textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '52px'
          }}>
            <ArrowLeft size={10} /> Zurück
          </Link>

          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: '#c8a05a', marginBottom: '20px'
          }}>
            Das Harmonisierungssystem
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
            fontSize: 'clamp(2.4rem, 5.5vw, 5.5rem)', lineHeight: 1.05,
            color: '#f5f0e8', maxWidth: '740px', marginBottom: '28px'
          }}>
            Wie Tervica wirklich funktioniert
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic', fontSize: 'clamp(1rem, 1.6vw, 1.35rem)',
            lineHeight: 1.75, color: 'rgba(245,240,232,.5)',
            maxWidth: '560px'
          }}>
            Keine Magie. Keine Versprechen. Torsionsfelder, Informationskodierung und 30 Jahre Forschung — erklärt ohne Abkürzungen.
          </p>
        </div>
      </div>

      {/* Principles */}
      <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 52px' }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: 'rgba(200,160,90,.5)', marginBottom: '60px'
        }}>
          Vier Grundprinzipien
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {PRINCIPLES.map(p => (
            <div key={p.n} className="mob-stack" style={{
              display: 'grid', gridTemplateColumns: '120px 1fr', gap: '60px',
              background: 'rgba(30,24,16,.4)', borderTop: '1px solid rgba(200,160,90,.1)',
              padding: '52px 48px',
              transition: 'border-color .3s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.3)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.1)')}
            >
              <div>
                <p style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.55rem', letterSpacing: '.4em', color: '#c8a05a', opacity: 0.5
                }}>{p.n}</p>
              </div>
              <div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 400, fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                  color: '#f5f0e8', marginBottom: '20px', lineHeight: 1.3
                }}>{p.title}</h3>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic', fontSize: '1.05rem',
                  color: 'rgba(245,240,232,.5)', lineHeight: 1.8
                }}>{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div style={{ background: '#13100a', borderTop: '1px solid rgba(200,160,90,.08)', borderBottom: '1px solid rgba(200,160,90,.08)' }}>
        <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 52px' }}>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.5)', marginBottom: '48px'
          }}>
            Der Prozess
          </p>
          <div className="mob-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' }}>
            {PROCESS.map((item, i) => (
              <div key={item.step} style={{
                background: 'rgba(10,9,5,.4)', padding: '40px 32px',
                borderTop: '1px solid rgba(200,160,90,.12)'
              }}>
                <p style={{
                  fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                  fontSize: '.5rem', letterSpacing: '.4em', color: '#c8a05a',
                  opacity: 0.5, marginBottom: '16px'
                }}>{String(i + 1).padStart(2, '0')}</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 400, fontSize: '1.2rem', color: '#f5f0e8', marginBottom: '14px'
                }}>{item.step}</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic', fontSize: '.95rem',
                  color: 'rgba(245,240,232,.4)', lineHeight: 1.7
                }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Torsionsfeld explainer */}
      <div className="mob-pad" style={{ maxWidth: '860px', margin: '0 auto', padding: '100px 52px' }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: 'rgba(200,160,90,.5)', marginBottom: '28px', textAlign: 'center'
        }}>
          Die Technologie
        </p>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1.8rem, 3.5vw, 3.2rem)', lineHeight: 1.2,
          color: '#f5f0e8', marginBottom: '32px', textAlign: 'center'
        }}>
          Was ist ein Torsionsfeld?
        </h2>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', lineHeight: 1.85,
          color: 'rgba(245,240,232,.55)', marginBottom: '24px'
        }}>
          Torsionsfelder sind Spin-Felder des physikalischen Vakuums — beschrieben von Akimow, Schiponow und Kozyrjew, bestätigt durch unabhängige Labore in Deutschland, Frankreich und Russland. Sie übertragen keine Energie im klassischen Sinne, sondern Information.
        </p>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', lineHeight: 1.85,
          color: 'rgba(245,240,232,.55)', marginBottom: '48px'
        }}>
          Ein Torveon-Generator ist aus einem speziell behandelten Fotopolymer gefertigt, das mit rechtsdrehenden Torsionsfeldern kodiert ist. Diese Kodierung bleibt dauerhaft aktiv — ohne Strom, ohne Wartung, ohne Verbrauchsmaterialien.
        </p>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href={`/${locale}/wissenschaft`} style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.28em', textTransform: 'uppercase',
            color: '#c8a05a', border: '1px solid rgba(200,160,90,.35)',
            padding: '14px 36px', textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            transition: 'all .3s'
          }}
          onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#c8a05a'; el.style.color = '#0a0905' }}
          onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = '#c8a05a' }}>
            Zur Forschung <ArrowRight size={11} />
          </Link>
          <Link href={`/${locale}/objektanalyse`} style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 400,
            fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
            color: '#0a0905', background: '#c8a05a',
            padding: '14px 36px', textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: '10px'
          }}>
            Analyse starten <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    </div>
  )
}
