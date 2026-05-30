'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'

type Step = 'building' | 'stressors' | 'symptoms' | 'result'

const STEPS: Step[] = ['building', 'stressors', 'symptoms', 'result']

const BUILDING_TYPES = [
  { id: 'wohnung', label: 'Wohnung', sub: 'Apartment / Mietwohnung' },
  { id: 'haus', label: 'Haus', sub: 'Einfamilienhaus / Villa' },
  { id: 'buero', label: 'Büro', sub: 'Arbeitsplatz / Home-Office' },
  { id: 'gewerbe', label: 'Gewerbe', sub: 'Praxis / Geschäft / Betrieb' },
]

const STRESSOR_OPTIONS = [
  { id: 'wlan', label: 'WLAN / Router', icon: '⌁' },
  { id: 'mobile', label: '5G / Mobilfunk', icon: '◎' },
  { id: 'geo', label: 'Geopathogene Zonen', icon: '⊕' },
  { id: 'strom', label: 'Elektroanlagen', icon: '∿' },
  { id: 'pv', label: 'Photovoltaik / Wechselrichter', icon: '◈' },
  { id: 'nachbar', label: 'Mobilfunkmast in der Nähe', icon: '↑' },
  { id: 'smart', label: 'Smart Meter / Digitalzähler', icon: '◻' },
  { id: 'wasser', label: 'Wasseradern', icon: '∼' },
]

const SYMPTOM_OPTIONS = [
  { id: 'schlaf', label: 'Schlafstörungen', sub: 'Einschlafen, unruhiger Schlaf' },
  { id: 'kopf', label: 'Kopfschmerzen', sub: 'Häufig oder chronisch' },
  { id: 'erschoepf', label: 'Erschöpfung', sub: 'Trotz ausreichend Schlaf' },
  { id: 'konzentration', label: 'Konzentrationsprobleme', sub: 'Gedankennebel, Vergesslichkeit' },
  { id: 'stress', label: 'Innere Unruhe', sub: 'Anspannung ohne erkennbaren Grund' },
  { id: 'immun', label: 'Häufige Erkrankungen', sub: 'Geschwächtes Immunsystem' },
]

const STEP_LABELS: Record<Step, string> = {
  building: 'Objekt',
  stressors: 'Belastungen',
  symptoms: 'Wohlbefinden',
  result: 'Empfehlung',
}

function getRecommendations(building: string, stressors: string[], symptoms: string[]) {
  const recs: { slug: string; name: string; reason: string; price: string }[] = []

  if (stressors.includes('geo') || stressors.includes('wasser')) {
    recs.push({ slug: 'terra', name: 'Torveon Terra', reason: 'Harmonisierung geopathogener Zonen und Wasseradern', price: '210 €' })
  }
  if (stressors.includes('wlan') || stressors.includes('mobile') || stressors.includes('smart')) {
    recs.push({ slug: 'rflex', name: 'Torveon R-Flex', reason: 'Direkte Harmonisierung am Smartphone — 24/7', price: '63 €' })
  }
  if (building === 'gewerbe' || stressors.includes('nachbar')) {
    recs.push({ slug: 'menhir', name: 'Torveon Menhir', reason: 'Großflächige Harmonisierung für Gewerbe und starke Außenquellen', price: '390 €' })
  }
  if (stressors.includes('wasser') || stressors.includes('pv')) {
    recs.push({ slug: 'flow', name: 'Torveon Flow', reason: 'Harmonisierung von Leitungswasser und elektrischen Systemen', price: '190 €' })
  }
  if (stressors.includes('strom') || stressors.includes('pv')) {
    const already = recs.find(r => r.slug === 'flow')
    if (!already) {
      recs.push({ slug: 'flow', name: 'Torveon Flow', reason: 'Neutralisierung technogener Strahlung im Gebäude', price: '190 €' })
    }
  }

  // Minimum: always recommend Terra for home
  if (recs.length === 0) {
    recs.push({ slug: 'terra', name: 'Torveon Terra', reason: 'Basisharmonisierung für Ihr Objekt', price: '210 €' })
  }

  // Dedupe
  const seen = new Set<string>()
  return recs.filter(r => { if (seen.has(r.slug)) return false; seen.add(r.slug); return true })
}

export default function ObjektanalysePage() {
  const locale = useLocale()
  const [currentStep, setCurrentStep] = useState(0)
  const [building, setBuilding] = useState('')
  const [stressors, setStressors] = useState<string[]>([])
  const [symptoms, setSymptoms] = useState<string[]>([])

  const step = STEPS[currentStep]

  const toggleStressor = (id: string) =>
    setStressors(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])

  const toggleSymptom = (id: string) =>
    setSymptoms(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])

  const canProceed = () => {
    if (step === 'building') return building !== ''
    if (step === 'stressors') return stressors.length > 0
    if (step === 'symptoms') return true // optional
    return true
  }

  const recommendations = getRecommendations(building, stressors, symptoms)

  return (
    <div style={{ minHeight: '100vh', background: '#0a0905', paddingTop: '80px' }}>

      {/* Header bar */}
      <div style={{
        borderBottom: '1px solid rgba(200,160,90,.1)',
        padding: '20px 0',
        background: '#0a0905',
        position: 'sticky', top: 0, zIndex: 10,
        backdropFilter: 'blur(8px)'
      }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href={`/${locale}`} style={{
            fontFamily: 'system-ui, sans-serif', fontWeight: 300,
            fontSize: '.55rem', letterSpacing: '.35em', textTransform: 'uppercase',
            color: 'rgba(200,160,90,.5)', textDecoration: 'none',
            display: 'flex', alignItems: 'center', gap: '8px',
            transition: 'color .3s'
          }}>
            <ArrowLeft size={10} /> Zurück
          </Link>

          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '24px', height: '24px',
                    border: `1px solid ${i <= currentStep ? '#c8a05a' : 'rgba(200,160,90,.2)'}`,
                    background: i < currentStep ? '#c8a05a' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all .3s'
                  }}>
                    {i < currentStep
                      ? <Check size={10} color="#0a0905" />
                      : <span style={{
                          fontFamily: 'system-ui, sans-serif', fontSize: '.5rem',
                          color: i === currentStep ? '#c8a05a' : 'rgba(200,160,90,.3)'
                        }}>{i + 1}</span>
                    }
                  </div>
                  <span style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.5rem', letterSpacing: '.25em', textTransform: 'uppercase',
                    color: i === currentStep ? '#c8a05a' : 'rgba(200,160,90,.3)'
                  }}>
                    {STEP_LABELS[s]}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{ width: '28px', height: '1px', background: 'rgba(200,160,90,.15)', margin: '0 8px' }} />
                )}
              </div>
            ))}
          </div>

          <div style={{ width: '60px' }} />
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '60px 40px' }}>

        {/* Step 1: Building */}
        {step === 'building' && (
          <div>
            <p style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '20px'
            }}>Schritt 1 von 3</p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(2rem, 4vw, 3.6rem)', lineHeight: 1.15,
              color: '#f5f0e8', marginBottom: '12px'
            }}>
              Welchen Raum möchten Sie harmonisieren?
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontSize: '1.15rem',
              color: 'rgba(245,240,232,.4)', marginBottom: '52px'
            }}>
              Die Art des Objekts bestimmt die Ausgangssituation Ihrer Analyse.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
              {BUILDING_TYPES.map(b => (
                <button
                  key={b.id}
                  onClick={() => setBuilding(b.id)}
                  style={{
                    background: building === b.id ? 'rgba(200,160,90,.12)' : 'rgba(30,24,16,.6)',
                    border: `1px solid ${building === b.id ? 'rgba(200,160,90,.6)' : 'rgba(200,160,90,.1)'}`,
                    padding: '36px 32px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all .25s'
                  }}
                >
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400, fontSize: '1.5rem',
                    color: building === b.id ? '#c8a05a' : '#f5f0e8',
                    marginBottom: '8px', transition: 'color .25s'
                  }}>
                    {b.label}
                  </p>
                  <p style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.6rem', letterSpacing: '.2em',
                    color: 'rgba(245,240,232,.35)'
                  }}>
                    {b.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Stressors */}
        {step === 'stressors' && (
          <div>
            <p style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '20px'
            }}>Schritt 2 von 3</p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(2rem, 4vw, 3.6rem)', lineHeight: 1.15,
              color: '#f5f0e8', marginBottom: '12px'
            }}>
              Welche Belastungsquellen sind in Ihrer Umgebung?
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontSize: '1.15rem',
              color: 'rgba(245,240,232,.4)', marginBottom: '52px'
            }}>
              Mehrfachauswahl möglich — wählen Sie alles, was zutrifft.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
              {STRESSOR_OPTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => toggleStressor(s.id)}
                  style={{
                    background: stressors.includes(s.id) ? 'rgba(200,160,90,.1)' : 'rgba(30,24,16,.5)',
                    border: `1px solid ${stressors.includes(s.id) ? 'rgba(200,160,90,.5)' : 'rgba(200,160,90,.08)'}`,
                    padding: '24px 28px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all .2s',
                    display: 'flex', alignItems: 'center', gap: '16px'
                  }}
                >
                  <span style={{
                    fontFamily: 'monospace', fontSize: '1.2rem',
                    color: stressors.includes(s.id) ? '#c8a05a' : 'rgba(200,160,90,.3)',
                    transition: 'color .2s', minWidth: '20px', textAlign: 'center'
                  }}>
                    {s.icon}
                  </span>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400, fontSize: '1.15rem',
                    color: stressors.includes(s.id) ? '#f5f0e8' : 'rgba(245,240,232,.6)',
                    transition: 'color .2s'
                  }}>
                    {s.label}
                  </p>
                  {stressors.includes(s.id) && (
                    <Check size={12} color="#c8a05a" style={{ marginLeft: 'auto' }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Symptoms */}
        {step === 'symptoms' && (
          <div>
            <p style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '20px'
            }}>Schritt 3 von 3</p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(2rem, 4vw, 3.6rem)', lineHeight: 1.15,
              color: '#f5f0e8', marginBottom: '12px'
            }}>
              Wie fühlen Sie sich in Ihrem Lebensraum?
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontSize: '1.15rem',
              color: 'rgba(245,240,232,.4)', marginBottom: '8px'
            }}>
              Symptome helfen, die Intensität der Belastung einzuschätzen. Wählen Sie optional aus.
            </p>
            <p style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.55rem', letterSpacing: '.2em',
              color: 'rgba(200,160,90,.4)', marginBottom: '48px'
            }}>
              DIESE ANGABEN SIND OPTIONAL
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', marginBottom: '20px' }}>
              {SYMPTOM_OPTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => toggleSymptom(s.id)}
                  style={{
                    background: symptoms.includes(s.id) ? 'rgba(200,160,90,.1)' : 'rgba(30,24,16,.5)',
                    border: `1px solid ${symptoms.includes(s.id) ? 'rgba(200,160,90,.5)' : 'rgba(200,160,90,.08)'}`,
                    padding: '24px 28px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all .2s'
                  }}
                >
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400, fontSize: '1.15rem',
                    color: symptoms.includes(s.id) ? '#f5f0e8' : 'rgba(245,240,232,.65)',
                    marginBottom: '6px', transition: 'color .2s'
                  }}>
                    {s.label}
                  </p>
                  <p style={{
                    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                    fontSize: '.56rem', letterSpacing: '.15em',
                    color: 'rgba(245,240,232,.3)'
                  }}>
                    {s.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Result */}
        {step === 'result' && (
          <div>
            <p style={{
              fontFamily: 'system-ui, sans-serif', fontWeight: 300,
              fontSize: '.6rem', letterSpacing: '.45em', textTransform: 'uppercase',
              color: '#c8a05a', marginBottom: '20px'
            }}>Ihre persönliche Empfehlung</p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
              fontSize: 'clamp(2rem, 4vw, 3.6rem)', lineHeight: 1.15,
              color: '#f5f0e8', marginBottom: '12px'
            }}>
              {recommendations.length === 1
                ? 'Eine präzise Lösung für Ihre Situation'
                : `${recommendations.length} aufeinander abgestimmte Lösungen`
              }
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: 'italic', fontSize: '1.15rem',
              color: 'rgba(245,240,232,.4)', marginBottom: '52px'
            }}>
              Basierend auf Ihren Angaben haben wir die optimale Kombination für Ihr Objekt identifiziert.
            </p>

            {/* Summary bar */}
            <div style={{
              background: 'rgba(200,160,90,.06)', border: '1px solid rgba(200,160,90,.15)',
              padding: '20px 28px', marginBottom: '32px',
              display: 'flex', gap: '32px', flexWrap: 'wrap'
            }}>
              <div>
                <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: '.5rem', letterSpacing: '.3em', color: 'rgba(200,160,90,.5)', marginBottom: '4px', textTransform: 'uppercase' }}>Objekt</p>
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1rem', color: '#f5f0e8' }}>
                  {BUILDING_TYPES.find(b => b.id === building)?.label || '—'}
                </p>
              </div>
              <div>
                <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: '.5rem', letterSpacing: '.3em', color: 'rgba(200,160,90,.5)', marginBottom: '4px', textTransform: 'uppercase' }}>Belastungsquellen</p>
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1rem', color: '#f5f0e8' }}>
                  {stressors.length} identifiziert
                </p>
              </div>
              {symptoms.length > 0 && (
                <div>
                  <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: '.5rem', letterSpacing: '.3em', color: 'rgba(200,160,90,.5)', marginBottom: '4px', textTransform: 'uppercase' }}>Symptome</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1rem', color: '#f5f0e8' }}>
                    {symptoms.length} angegeben
                  </p>
                </div>
              )}
            </div>

            {/* Recommendations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '48px' }}>
              {recommendations.map((rec, i) => (
                <div key={rec.slug} style={{
                  background: i === 0 ? 'rgba(200,160,90,.08)' : 'rgba(30,24,16,.5)',
                  border: `1px solid ${i === 0 ? 'rgba(200,160,90,.35)' : 'rgba(200,160,90,.08)'}`,
                  padding: '32px 36px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px'
                }}>
                  <div style={{ flex: 1 }}>
                    {i === 0 && (
                      <p style={{
                        fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                        fontSize: '.5rem', letterSpacing: '.35em', textTransform: 'uppercase',
                        color: '#c8a05a', marginBottom: '10px'
                      }}>Hauptempfehlung</p>
                    )}
                    <p style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontWeight: 400, fontSize: '1.4rem',
                      color: '#f5f0e8', marginBottom: '8px'
                    }}>
                      {rec.name}
                    </p>
                    <p style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontStyle: 'italic', fontSize: '1rem',
                      color: 'rgba(245,240,232,.45)', lineHeight: 1.6
                    }}>
                      {rec.reason}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontWeight: 300, fontSize: '1.6rem',
                      color: '#c8a05a', marginBottom: '12px'
                    }}>
                      {rec.price}
                    </p>
                    <Link href={`/${locale}/produkte/${rec.slug}`} style={{
                      fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                      fontSize: '.52rem', letterSpacing: '.25em', textTransform: 'uppercase',
                      color: '#0a0905', background: '#c8a05a',
                      padding: '10px 20px', textDecoration: 'none',
                      display: 'inline-flex', alignItems: 'center', gap: '8px'
                    }}>
                      Details <ArrowRight size={9} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div style={{
              textAlign: 'center',
              borderTop: '1px solid rgba(200,160,90,.1)',
              paddingTop: '48px'
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 300, fontSize: '1.3rem',
                color: 'rgba(245,240,232,.5)', marginBottom: '8px'
              }}>
                Unsicher? Sprechen Sie mit einem Tervica-Experten.
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic', fontSize: '1rem',
                color: 'rgba(245,240,232,.3)', marginBottom: '28px'
              }}>
                Kostenlose Erstberatung — persönlich, ohne Verkaufsdruck.
              </p>
              <a href="mailto:info@tervica.de" style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.6rem', letterSpacing: '.28em', textTransform: 'uppercase',
                color: 'rgba(200,160,90,.6)', textDecoration: 'none',
                borderBottom: '1px solid rgba(200,160,90,.2)',
                paddingBottom: '2px', transition: 'color .3s, border-color .3s'
              }}>
                info@tervica.de
              </a>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        {step !== 'result' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '52px' }}>
            <button
              onClick={() => setCurrentStep(s => Math.max(0, s - 1))}
              disabled={currentStep === 0}
              style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 300,
                fontSize: '.58rem', letterSpacing: '.25em', textTransform: 'uppercase',
                color: currentStep === 0 ? 'rgba(200,160,90,.2)' : 'rgba(200,160,90,.5)',
                background: 'transparent', border: 'none',
                cursor: currentStep === 0 ? 'default' : 'pointer',
                display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'color .3s'
              }}
            >
              <ArrowLeft size={10} /> Zurück
            </button>

            <button
              onClick={() => { if (canProceed()) setCurrentStep(s => s + 1) }}
              disabled={!canProceed()}
              style={{
                fontFamily: 'system-ui, sans-serif', fontWeight: 400,
                fontSize: '.62rem', letterSpacing: '.28em', textTransform: 'uppercase',
                color: canProceed() ? '#0a0905' : 'rgba(200,160,90,.3)',
                background: canProceed() ? '#c8a05a' : 'rgba(200,160,90,.1)',
                border: 'none',
                padding: '14px 44px', cursor: canProceed() ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', gap: '10px',
                transition: 'all .25s'
              }}
            >
              {step === 'symptoms' ? 'Empfehlung anzeigen' : 'Weiter'} <ArrowRight size={11} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
