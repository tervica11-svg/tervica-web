export function CinematicStrip() {
  return (
    <section style={{ position: 'relative', height: '70vh', minHeight: '440px', overflow: 'hidden' }}>
      <img
        src="/products/flow.jpg"
        alt=""
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
      />
      {/* Overlays */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to right, rgba(10,9,5,.8) 0%, rgba(10,9,5,.35) 50%, rgba(10,9,5,.7) 100%)'
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(10,9,5,1) 0%, transparent 15%, transparent 85%, rgba(10,9,5,1) 100%)'
      }} />

      {/* Text overlay */}
      <div className="reveal" style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'flex-start', justifyContent: 'center',
        padding: '0 10vw', zIndex: 1
      }}>
        <p style={{
          fontFamily: 'system-ui, sans-serif', fontWeight: 300,
          fontSize: '.58rem', letterSpacing: '.4em', textTransform: 'uppercase',
          color: '#c8a05a', marginBottom: '24px'
        }}>
          Torveon Flow
        </p>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300,
          fontSize: 'clamp(2rem, 4vw, 3.8rem)', lineHeight: 1.2,
          color: '#f5f0e8', maxWidth: '560px', marginBottom: '16px'
        }}>
          Nicht schützen.<br />
          <em>Wiederherstellen.</em>
        </h2>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic', fontSize: 'clamp(.95rem, 1.5vw, 1.2rem)',
          letterSpacing: '.12em', color: 'rgba(245,240,232,.45)'
        }}>
          Wasser · Erde · Energie · Information
        </p>
      </div>
    </section>
  )
}
