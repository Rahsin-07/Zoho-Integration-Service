'use client'
import { useEffect, useRef } from 'react'

export default function WhatWeDo() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.15 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="what-we-do" style={{ background: '#fff', position: 'relative' }} ref={ref}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 fade-up">
            <div className="section-label">Why integration breaks</div>
            <h2 className="section-title">
              The real problem isn't setup — <span className="grad-blue-red">it's integration</span>
            </h2>
            <p style={{ fontSize: '1.02rem', color: '#475569', lineHeight: 1.8, marginBottom: 18, fontFamily: 'Inter,sans-serif' }}>
              You purchased Zoho One because someone said, <em>"Everything talks to everything."</em> Then sales is in Zoho CRM, finance is in Zoho Books, support is in Zoho Desk, and somehow your team is still copying and pasting customer information between tabs.
            </p>
            <p style={{ fontSize: '1.02rem', color: '#475569', lineHeight: 1.8, marginBottom: 24, fontFamily: 'Inter,sans-serif' }}>
              It's not a Zoho issue. It's an integration problem. And it's usually fixable in <strong style={{ color: '#0b1220' }}>weeks, not quarters</strong>.
            </p>
            <p style={{ fontSize: '1.02rem', color: '#475569', lineHeight: 1.8, marginBottom: 30, fontFamily: 'Inter,sans-serif' }}>
              We don't sell licenses. We connect the wires — so the platform you already paid for finally earns its keep.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
              {['Zoho REST API', 'Webhooks', 'OAuth 2.0', 'Deluge', 'Two-way sync', 'Middleware'].map(t => (
                <span key={t} style={{
                  background: '#f6f1ea', border: '1px solid #e8e3dc', borderRadius: 50,
                  padding: '6px 14px', fontSize: '0.82rem', fontWeight: 600,
                  color: '#334155', fontFamily: 'Inter,sans-serif',
                }}>{t}</span>
              ))}
            </div>

            <a href="#consultation" className="btn-primary-custom ahover">
              Show Me Where My Stack Is Broken <i className="bi bi-arrow-right" />
            </a>
          </div>

          <div className="col-lg-6 fade-up" style={{ transitionDelay: '0.15s' }}>
            {/* "Broken stack vs Connected stack" visual */}
            <div style={{ position: 'relative', padding: 28 }}>
              <div aria-hidden style={{
                position: 'absolute', inset: 0, opacity: 0.55, borderRadius: 28,
                background: 'linear-gradient(135deg, #eff6ff 0%, #fef2f2 50%, #fffbeb 100%)',
              }} />

              <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
                {/* Broken state */}
                <div style={{
                  background: '#fff', border: '1px dashed #cbd5e1', borderRadius: 16,
                  padding: 22, boxShadow: '0 8px 24px rgba(11,18,32,0.05)',
                  position: 'relative', transform: 'rotate(-1deg)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <i className="bi bi-exclamation-triangle-fill" style={{ color: '#dc2626', fontSize: '1rem' }} />
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#dc2626', letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'Inter,sans-serif' }}>Before</div>
                    <div style={{ flex: 1, height: 1, background: '#fee2e2' }} />
                    <div style={{ fontSize: '0.7rem', color: '#64748b', fontFamily: 'Inter,sans-serif', fontStyle: 'italic' }}>Disconnected silos</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                    {['CRM','Books','Desk','Tally'].map((s) => (
                      <div key={s} style={{
                        background: '#f1f5f9', border: '1px solid #e2e8f0',
                        borderRadius: 8, padding: '10px 8px', textAlign: 'center',
                        fontSize: '0.75rem', fontWeight: 700, color: '#475569',
                        fontFamily: 'Plus Jakarta Sans,sans-serif',
                      }}>{s}</div>
                    ))}
                  </div>
                  <div style={{ marginTop: 14, fontSize: '0.78rem', color: '#64748b', fontStyle: 'italic', fontFamily: 'Inter,sans-serif' }}>
                    Copy-paste between tabs · Duplicate contacts · No source of truth
                  </div>
                </div>

                {/* Down arrow with tri-gradient */}
                <div style={{ display: 'flex', justifyContent: 'center', margin: '-6px 0' }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%',
                    background: 'var(--grad-tri)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '1.1rem',
                    boxShadow: '0 12px 28px rgba(220,38,38,0.35)',
                  }}>
                    <i className="bi bi-arrow-down" />
                  </div>
                </div>

                {/* Connected state */}
                <div style={{
                  background: '#0b1220', borderRadius: 16, padding: 22,
                  boxShadow: '0 20px 50px rgba(11,18,32,0.30)',
                  position: 'relative', overflow: 'hidden',
                  transform: 'rotate(1deg)',
                }}>
                  <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--grad-tri)' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <i className="bi bi-check-circle-fill" style={{ color: '#10b981', fontSize: '1rem' }} />
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#fbbf24', letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'Inter,sans-serif' }}>After</div>
                    <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter,sans-serif', fontStyle: 'italic' }}>Two-way sync</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                    {[
                      { s: 'CRM', c: '#2563eb' },
                      { s: 'Books', c: '#16a34a' },
                      { s: 'Desk', c: '#dc2626' },
                      { s: 'Tally', c: '#f59e0b' },
                    ].map((m) => (
                      <div key={m.s} style={{
                        background: `${m.c}26`, border: `1px solid ${m.c}66`,
                        borderRadius: 8, padding: '10px 8px', textAlign: 'center',
                        fontSize: '0.75rem', fontWeight: 700, color: '#fff',
                        fontFamily: 'Plus Jakarta Sans,sans-serif',
                      }}>{m.s}</div>
                    ))}
                  </div>
                  {/* Connection lines */}
                  <svg viewBox="0 0 320 24" style={{ width: '100%', height: 24, marginTop: 6 }} aria-hidden>
                    <path d="M 40 0 Q 60 24, 80 0" stroke="#2563eb" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
                    <path d="M 120 0 Q 140 24, 160 0" stroke="#dc2626" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
                    <path d="M 200 0 Q 220 24, 240 0" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
                  </svg>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontStyle: 'italic', fontFamily: 'Inter,sans-serif', textAlign: 'center', marginTop: 4 }}>
                    One source of truth · Real-time · Audit-logged
                  </div>
                </div>
              </div>

              {/* Annotation */}
              <div style={{
                position: 'relative', textAlign: 'center', marginTop: 22,
                fontSize: '0.86rem', color: '#475569', fontFamily: 'Inter,sans-serif', fontStyle: 'italic',
              }}>
                <i className="bi bi-stopwatch" style={{ color: '#2563eb', marginRight: 6 }} />
                Most stacks rewired in <strong style={{ color: '#0b1220' }}>2–4 weeks</strong>, not quarters.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
