'use client'
import { useEffect, useRef } from 'react'

const stats = [
  { num: 100, suffix: '%',   label: 'Custom Integration Approach' },
  { num: 99,  suffix: '%+',  label: 'Data Sync Accuracy' },
  { num: 24,  suffix: ' wks',label: 'Average Go-Live Time', prefix: '2–', display: '2–4', skipCount: true },
]

// Logos/labels floating around the hero — represent the systems we wire together
const systemChips = [
  { label: 'Zoho CRM',      icon: 'bi-diagram-3',        x: '4%',  y: '14%', delay: 0,    color: '#2563eb' },
  { label: 'QuickBooks',    icon: 'bi-currency-dollar',  x: '82%', y: '12%', delay: 0.4,  color: '#16a34a' },
  { label: 'Shopify',       icon: 'bi-bag-check',        x: '3%',  y: '60%', delay: 0.8,  color: '#2563eb' },
  { label: 'WhatsApp API',  icon: 'bi-whatsapp',         x: '85%', y: '58%', delay: 0.2,  color: '#16a34a' },
  { label: 'Salesforce',    icon: 'bi-cloud',            x: '14%', y: '82%', delay: 0.6,  color: '#dc2626' },
  { label: 'Google Workspace', icon: 'bi-google',        x: '78%', y: '82%', delay: 1.0,  color: '#f59e0b' },
  { label: 'Deluge',        icon: 'bi-code-slash',       x: '90%', y: '36%', delay: 1.2,  color: '#dc2626' },
  { label: 'Razorpay',      icon: 'bi-credit-card-2-back',x:'1%',  y: '38%', delay: 1.4,  color: '#2563eb' },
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

     
      {/* <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {systemChips.map((c, i) => (
          <div key={c.label}
            className="d-none d-md-inline-flex"
            style={{
              position: 'absolute', left: c.x, top: c.y,
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)',
              border: '1px solid #e8e3dc', borderRadius: 999, padding: '7px 14px',
              fontSize: '0.78rem', fontFamily: 'Inter,sans-serif', fontWeight: 600,
              color: '#334155', boxShadow: '0 8px 24px rgba(11,18,32,0.07)',
              alignItems: 'center', gap: 8,
              animation: `float-y ${5 + (i % 3) * 1.2}s ease-in-out ${c.delay}s infinite`,
              whiteSpace: 'nowrap',
            }}>
            <i className={`bi ${c.icon}`} style={{ color: c.color, fontSize: '0.95rem' }} />
            {c.label}
          </div>
        ))}
      </div> */}

      <div className="container position-relative text-center" style={{ zIndex: 2 }}>
        {/* Badge */}
        <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'center' }}>
          <div className="pill">
            <span className="pill-dot" />
            <span>Certified Zoho Partner · India</span>
            <span style={{ width: 1, height: 14, background: '#e8e3dc' }} />
            <span style={{ color: '#2563eb', fontWeight: 700 }}>
              <i className="bi bi-patch-check-fill" /> Authorized
            </span>
          </div>
        </div>

        {/* H1 */}
        <h1 style={{
          fontFamily: 'Plus Jakarta Sans,sans-serif',
          fontSize: 'clamp(2.3rem, 5.6vw, 4.1rem)',
          fontWeight: 800, color: '#0b1220',
          marginBottom: 24, letterSpacing: '-0.028em', lineHeight: 1.06,
          maxWidth: 960, margin: '0 auto 24px',
        }}>
          Make your <span className="grad-blue-red">Zoho stack</span> actually<br />
          talk to <span className="grad-red-yellow">the rest of your business</span>
        </h1>

        <p style={{
          fontSize: '1.12rem', color: '#475569', maxWidth: 680,
          margin: '0 auto 40px', lineHeight: 1.75, fontFamily: 'Inter,sans-serif',
        }}>
          We're a certified Zoho partner that builds custom Zoho integrations the way they should be built — clean APIs, two-way data sync, secure OAuth, and Deluge automations that hold up at scale. <strong style={{ color: '#0b1220' }}>No bandaid fixes. No "it works for now."</strong>
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 72 }}>
          <a href="#consultation" className="btn-gradient ahover" style={{ padding: '0.92rem 2rem', fontSize: '0.95rem' }}>
            Map My Integration in 30 Mins <i className="bi bi-arrow-right" />
          </a>
          <a href="#services"
            style={{
              background: '#fff', color: '#0b1220', border: '2px solid #e8e3dc',
              borderRadius: 12, padding: '0.84rem 1.9rem',
              fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: '0.95rem',
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#0b1220'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(11,18,32,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8e3dc'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'none' }}
          >
            See What We Build <i className="bi bi-grid-3x3-gap" />
          </a>
        </div>

        {/* Stats — premium glass card with tri-color top bar */}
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
                  fontFamily: 'Plus Jakarta Sans,sans-serif',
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
