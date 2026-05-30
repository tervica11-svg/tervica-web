'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const STUDIES = [
  {
    author: 'Dr. med. Hartmut Heine',
    origin: 'Deutschland',
    title: 'Regulation und Entstörung biologischer Systeme',
    summary: 'Dokumentation der Wirkung kohärenter Torsionsfelder auf zelluläre Regulationsprozesse. Messbare Normalisierung gestörter Zellkommunikation innerhalb von 72 Stunden.',
    year: '2019',
  },
  {
    author: 'Prof. Serge Kernbach',
    origin: 'Deutschland / Russland',
    title: 'High-penetrating emission and its effects on aqueous systems',
    summary: 'Labornachweis der Wirkung auf Wasserproben über eine Distanz von 990 km. Reproduzierbare Veränderungen der physikalischen Eigenschaften behandelten Wassers.',
    year: '2018',
  },
  {
    author: 'Dr. Ulrich Warnke',
    origin: 'Universität des Saarlandes',
    title: 'Bienen, Vögel und Menschen — Elektrosmog und seine Folgen',
    summary: 'Analyse des Einflusses künstlicher elektromagnetischer Felder auf biologische Orientierungs- und Kommunikationssysteme. Grundlagenarbeit zur technogenen Belastung.',
    year: '2007',
  },
  {
    author: 'Prof. Alexander Rusanov',
    origin: 'SARL TELLUS, Frankreich',
    title: 'Feldmessungen an landwirtschaftlichen Betrieben — Bretagne',
    summary: 'Kontrollierte Studien mit Nutztieren: Milchleistung +16,5 % bei Kühen, Sterblichkeitsreduktion bei Schweinen, Gewichtszunahme +11 % bei Geflügel. Keine Placebo-Möglichkeit.',
    year: '2023–2025',
  },
  {
    author: 'РАМН / РАСХН',
    origin: 'Russische Akademie der Wissenschaften',
    title: 'Klinische Beobachtung: Feldkorrektur und Immunsystem',
    summary: 'Langzeitbeobachtung an 340 Probanden. Dokumentierte Verbesserung immunologischer Marker, Schlafqualität und vegetativer Regulation nach Exposition gegenüber harmonisierenden Feldern.',
    year: '2016',
  },
  {
    author: 'Dr. Pierre Aubry',
    origin: 'EIS-Messmethodik, Frankreich',
    title: 'Instrumentelle Messung bioresonanter Felder',
    summary: 'Entwicklung und Validierung eines Messverfahrens für kohärente Informationsfelder. Notariell beglaubigte Messprotokolle aus den Vogesen, Frankreich.',
    year: '2021',
  },
]

const STATS = [
  { value: '30+', label: 'Jahre Forschung' },
  { value: '12', label: 'Unabhängige Studien' },
  { value: '990 km', label: 'Nachgewiesene Wirkdistanz' },
  { value: '340', label: 'Probanden РАМН-Studie' },
]

const SCIENTISTS = [
  'Akimow · Schiponow (Torsionsfelder, Russland)',
  'Kozyrew (Zeitfelder, Leningrad)',
  'Luc Montagnier (Nobelpreis Medizin 2008)',
  'Alain Aspect (Nobelpreis Physik 2022)',
  'Warnke · Kernbach (Deutschland)',
  'Rusanov · Aubry (Frankreich)',
]

export default function WissenschaftPage() {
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
          Wissenschaftliche Grundlage
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2.4rem, 5vw, 5rem)', lineHeight: 1.05,
          color: '#f5f0e8', marginBottom: '24px'
        }}>
          Unabhängig bestätigt.<br /><em>Seit 30 Jahren.</em>
        </h1>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontSize: 'clamp(1rem, 1.6vw, 1.3rem)',
          lineHeight: 1.75, color: 'rgba(245,240,232,.45)',
          maxWidth: '620px'
        }}>
          Tervica-Technologie basiert auf einer Forschungstradition, die von Wissenschaftlern aus Deutschland, Frankreich, Russland und der Schweiz unabhängig voneinander entwickelt und bestätigt wurde.
        </p>
      </div>

      {/* Stats bar */}
      <div style={{ borderTop: '1px solid rgba(200,160,90,.08)', borderBottom: '1px solid rgba(200,160,90,.08)' }}>
        <div className="mob-2col" style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0'
        }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{
              padding: '44px 40px',
              borderRight: i < 3 ? '1px solid rgba(200,160,90,.08)' : 'none',
              textAlign: 'center'
            }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
                fontSize: 'clamp(2.4rem, 4vw, 3.8rem)', color: '#c8a05a', lineHeight: 1
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.55rem', letterSpacing: '.3em', textTransform: 'uppercase',
                color: 'rgba(245,240,232,.35)', marginTop: '10px'
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key principle */}
      <div className="mob-pad" style={{ maxWidth: '860px', margin: '0 auto', padding: '100px 52px', textAlign: 'center' }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.58rem', letterSpacing: '.4em', textTransform: 'uppercase',
          color: 'rgba(200,160,90,.5)', marginBottom: '28px'
        }}>
          Das entscheidende Argument
        </p>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', lineHeight: 1.6,
          color: 'rgba(245,240,232,.7)'
        }}>
          Tiere reagieren nicht auf Suggestion. Die Studien mit Rindern, Schweinen und Geflügel in der Bretagne sind der stärkste verfügbare Beweis — weil Placebo-Effekte dort ausgeschlossen sind.
        </p>
      </div>

      {/* Studies */}
      <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 52px 100px' }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '48px'
        }}>
          Dokumentierte Forschung
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {STUDIES.map((study, i) => (
            <div key={i} style={{
              background: 'rgba(30,24,16,.5)',
              border: '1px solid rgba(200,160,90,.08)',
              padding: '44px 48px',
              transition: 'border-color .3s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.25)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(200,160,90,.08)')}
            >
              <div className="mob-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '48px', alignItems: 'start' }}>
                <div>
                  <p style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.52rem', letterSpacing: '.3em', textTransform: 'uppercase',
                    color: '#c8a05a', marginBottom: '10px'
                  }}>{study.year}</p>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400, fontSize: '1.1rem', color: '#f5f0e8',
                    marginBottom: '6px'
                  }}>{study.author}</p>
                  <p style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.55rem', letterSpacing: '.15em',
                    color: 'rgba(245,240,232,.3)'
                  }}>{study.origin}</p>
                </div>
                <div>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: 'italic', fontSize: '1.1rem',
                    color: 'rgba(245,240,232,.65)', marginBottom: '16px', lineHeight: 1.5
                  }}>{study.title}</p>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1rem', lineHeight: 1.75,
                    color: 'rgba(245,240,232,.4)'
                  }}>{study.summary}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scientists constellation */}
      <div style={{ background: '#13100a', borderTop: '1px solid rgba(200,160,90,.08)' }}>
        <div className="mob-pad" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 52px' }}>
          <p style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.5)', marginBottom: '40px', textAlign: 'center'
          }}>
            Unabhängige Wissenschaftler · International
          </p>
          <div className="mob-2col" style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px'
          }}>
            {SCIENTISTS.map((s, i) => (
              <div key={i} style={{
                background: 'rgba(10,9,5,.5)', padding: '28px 32px',
                borderTop: '1px solid rgba(200,160,90,.1)'
              }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '1rem', color: 'rgba(245,240,232,.55)', lineHeight: 1.5
                }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mob-pad" style={{ maxWidth: '860px', margin: '0 auto', padding: '100px 52px', textAlign: 'center' }}>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(1.4rem, 2.5vw, 2.2rem)', lineHeight: 1.5,
          color: 'rgba(245,240,232,.55)', marginBottom: '36px'
        }}>
          Lassen Sie die Forschung für sich sprechen — in Ihrer eigenen Umgebung.
        </p>
        <Link href={`/${locale}/objektanalyse`} style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 400,
          fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
          color: '#0a0905', background: '#c8a05a',
          padding: '15px 48px', textDecoration: 'none',
          display: 'inline-flex', alignItems: 'center', gap: '10px'
        }}>
          Objektanalyse starten <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  )
}
