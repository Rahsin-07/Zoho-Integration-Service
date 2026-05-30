'use client'
import { useEffect, useRef } from 'react'

const stats = [
  { num: 100, suffix: '%',   label: 'Custom Integration Approach' },
  { num: 99,  suffix: '%+',  label: 'Data Sync Accuracy' },
  { num: 24,  suffix: ' wks',label: 'Average Go-Live Time', display: '2 to 4', skipCount: true },
]

export default function Hero() {
  const statsRef = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        statsRef.current?.querySelectorAll('.stat-num').forEach(el => {
          if (el.dataset.skipCount === 'true') return
          const target = parseInt(el.dataset.target)
          const suffix = el.dataset.suffix
          let start = 0
          const step = Math.max(1, Math.ceil(target / 40))
          const timer = setInterval(() => {
            start = Math.min(start + step, target)
            el.textContent = start + suffix
            if (start >= target) clearInterval(timer)
          }, 28)
        })
      }
    }, { threshold: 0.4 })
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hero" style={{
      background: 'linear-gradient(160deg, #fafaf7 0%, #f0ece5 100%)',
      padding: '100px 0 90px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Tri-color gradient blobs */}
      <div aria-hidden style={{ position: 'absolute', width: 520, height: 520, top: -200, left: -140, background: 'radial-gradient(circle at center, rgba(37,99,235,0.18), transparent 60%)', animation: 'blob-drift 14s ease-in-out infinite', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', width: 560, height: 560, bottom: -240, right: -180, background: 'radial-gradient(circle at center, rgba(245,158,11,0.16), transparent 60%)', animation: 'blob-drift 18s ease-in-out infinite reverse', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', width: 400, height: 400, top: '30%', right: '20%', background: 'radial-gradient(circle at center, rgba(220,38,38,0.10), transparent 60%)', animation: 'blob-drift 22s ease-in-out infinite', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.45 }} className="dot-grid" />

      <div className="container position-relative text-center" style={{ zIndex: 2 }}>
        {/* Badge */}
        <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'center' }}>
          <div className="pill">
            <span className="pill-dot" />
            <span>Authorized Zoho Partner · India</span>
          </div>
        </div>

        {/* H1 */}
        <h1 style={{
          fontFamily: 'Inter,sans-serif',
          fontSize: 'clamp(2.3rem, 3.6vw, 3.4rem)',
          fontWeight: 800, color: '#0b1220',
          marginBottom: 24, letterSpacing: '-0.028em', lineHeight: 1.08,
          maxWidth: 960, margin: '0 auto 24px',
        }}>
          Make your <span className="grad-blue-red">Zoho stack</span> actually<br />
          talk to <span className="grad-red-yellow">the rest of your business</span>
        </h1>

        <p style={{
          fontSize: '1.12rem', color: '#475569', maxWidth: 720,
          margin: '0 auto 40px', lineHeight: 1.75, fontFamily: 'Inter,sans-serif',
        }}>
          We're a certified Zoho partner that builds custom Zoho integrations the way they should be built, clean APIs, two-way data sync, secure OAuth, and Deluge automations that hold up at scale. <strong style={{ color: '#0b1220' }}>No bandaid fixes. No "it works for now."</strong>
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 72 }}>
          <a href="#consultation" className="btn-gradient ahover" style={{ padding: '0.92rem 2rem', fontSize: '0.95rem' }}>
            Map My Integration in 30 Mins <i className="bi bi-arrow-right" />
          </a>
        </div>

        {/* Stats */}
        <div ref={statsRef} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 0,
          padding: '40px 32px', background: '#fff',
          border: '1px solid #e8e3dc', borderRadius: 26, maxWidth: 920, margin: '0 auto',
          boxShadow: '0 28px 70px rgba(11,18,32,0.08), 0 1px 0 rgba(255,255,255,0.6) inset',
          position: 'relative', overflow: 'hidden',
        }}>
          <div aria-hidden style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 4,
            background: 'var(--grad-tri)',
          }} />
          {stats.map((s, i) => (
            <div key={s.label} style={{
              textAlign: 'center', padding: '10px 14px',
              borderRight: i < stats.length - 1 ? '1px solid #e8e3dc' : 'none',
            }}>
              <div className="stat-num"
                data-target={s.num} data-suffix={s.suffix}
                data-skip-count={s.skipCount ? 'true' : 'false'}
                style={{
                  fontFamily: 'Inter,sans-serif',
                  fontSize: 'clamp(2rem, 3vw, 2.7rem)',
                  fontWeight: 800,
                  background: 'var(--grad-tri)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text', lineHeight: 1,
                }}>
                {s.skipCount ? s.display : `0${s.suffix}`}
              </div>
              <div style={{
                fontSize: '0.82rem', color: '#64748b', marginTop: 10,
                fontFamily: 'Inter,sans-serif', lineHeight: 1.4,
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
