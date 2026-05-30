'use client'
import { useEffect, useRef } from 'react'

const steps = [
  { num: '01', icon: 'bi-search',         title: 'Discovery & Audit',        desc: 'We audit your existing tools, data flows and integration needs. You get a clear plan of what needs to connect and why.' },
  { num: '02', icon: 'bi-diagram-2',      title: 'Integration Architecture', desc: 'We define how systems will connect: APIs, field mapping, sync logic, error handling, and security setup.' },
  { num: '03', icon: 'bi-hammer',         title: 'Build & Configure',        desc: 'We set up APIs, webhooks, Deluge scripts, and connectors. Everything is built and tested in a sandbox first.' },
  { num: '04', icon: 'bi-shield-check',   title: 'Test & Validate',          desc: 'We test with real data, handle edge cases, and make sure all systems sync correctly without errors.' },
  { num: '05', icon: 'bi-rocket-takeoff', title: 'Go Live & Support',        desc: 'We launch in phases, monitor performance, and support your team to ensure everything runs smoothly.' },
]

// Tri-color flow: blue (plan) -> red (build) -> yellow (launch)
const STEP_COLORS = [
  { ring: '#3b82f6', node: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
  { ring: '#1d4ed8', node: 'linear-gradient(135deg, #2563eb, #1d4ed8)' },
  { ring: '#ef4444', node: 'linear-gradient(135deg, #dc2626, #ef4444)' },
  { ring: '#b91c1c', node: 'linear-gradient(135deg, #dc2626, #b91c1c)' },
  { ring: '#f59e0b', node: 'linear-gradient(135deg, #f59e0b, #d97706)' },
]

export default function Process() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" style={{
      background: 'linear-gradient(135deg, #0b1220 0%, #1e3a8a 100%)',
      position: 'relative', overflow: 'hidden', color: '#fff',
    }} ref={ref}>
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 80% 20%, rgba(99,179,237,0.2) 0%, transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(220,38,38,0.16) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(245,158,11,0.14) 0%, transparent 55%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.25 }} className="grid-pattern-light" />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.8px',
              textTransform: 'uppercase', color: '#f59e0b', marginBottom: 14,
            }}>
              <span style={{ width: 28, height: 2, background: 'currentColor', borderRadius: 2 }} />
              How we work
            </span>
          </div>
          <h2 style={{
            fontFamily: 'Inter,sans-serif',
            fontSize: 'clamp(2rem, 4.2vw, 3.1rem)', fontWeight: 800,
            color: '#fff', marginBottom: 18, letterSpacing: '-0.022em', lineHeight: 1.1,
          }}>
            Five steps. <span style={{
              background: 'linear-gradient(95deg, #93c5fd, #fca5a5, #fcd34d)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>No surprises</span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.72)', fontSize: '1.04rem',
            maxWidth: 700, margin: '0 auto',
            fontFamily: 'Inter,sans-serif', lineHeight: 1.7,
          }}>
            Most Zoho projects fail because of small but important details that are ignored, such as mismatched fields, user permissions, and data cases that are not tidied up. All of this is taken care of at the beginning. Before you start building anything, you already know how your system will function.
          </p>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="d-none d-lg-block" style={{ position: 'relative', marginTop: 70 }}>
          <div aria-hidden style={{
            position: 'absolute', top: 36, left: '8%', right: '8%', height: 3,
            background: 'linear-gradient(90deg, rgba(147,197,253,0.45) 0%, rgba(252,165,165,0.55) 50%, rgba(252,211,77,0.6) 100%)',
            borderRadius: 3,
          }} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
            {steps.map((s, i) => {
              const c = STEP_COLORS[i]
              return (
                <div key={s.num} className="step-cell fade-up" style={{ textAlign: 'center', position: 'relative', cursor: 'default', transitionDelay: `${i * 0.16}s` }}>
                  <div className="step-node" style={{
                    width: 72, height: 72, margin: '0 auto 20px',
                    borderRadius: '50%', background: c.node,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '1.55rem',
                    boxShadow: `0 8px 24px ${c.ring}66, 0 0 0 6px #0b1220, 0 0 0 7px ${c.ring}66`,
                    transition: 'transform 0.3s', position: 'relative', zIndex: 2,
                  }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <div style={{
                    fontFamily: 'Inter,sans-serif', fontSize: '0.72rem',
                    fontWeight: 800, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 6,
                  }}>STEP {s.num}</div>
                  <h3 style={{
                    fontFamily: 'Inter,sans-serif', fontSize: '1.05rem',
                    fontWeight: 700, color: '#fff', marginBottom: 10, lineHeight: 1.3,
                  }}>{s.title}</h3>
                  <p style={{
                    fontSize: '0.84rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65,
                    fontFamily: 'Inter,sans-serif', padding: '0 8px', marginBottom: 0,
                  }}>{s.desc}</p>
                </div>
              )
            })}
          </div>
          <style>{`
            .step-cell:hover .step-node { transform: translateY(-5px) scale(1.07); }
          `}</style>
        </div>

        {/* Mobile vertical timeline */}
        <div className="d-lg-none">
          {steps.map((s, i) => {
            const c = STEP_COLORS[i]
            return (
              <div key={s.num} className="fade-up" style={{ display: 'flex', gap: 20, padding: '20px 0', position: 'relative', transitionDelay: `${i * 0.16}s` }}>
                {i < steps.length - 1 && (
                  <div aria-hidden style={{
                    position: 'absolute', left: 29, top: 72,
                    width: 2, height: 'calc(100% - 42px)',
                    background: `linear-gradient(180deg, ${c.ring}80, ${STEP_COLORS[i+1].ring}80)`,
                  }} />
                )}
                <div style={{
                  width: 60, height: 60, minWidth: 60, borderRadius: '50%',
                  background: c.node, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: '1.3rem',
                  boxShadow: `0 6px 20px ${c.ring}66`, zIndex: 1,
                }}>
                  <i className={`bi ${s.icon}`} />
                </div>
                <div style={{ paddingTop: 6 }}>
                  <div style={{
                    fontFamily: 'Inter,sans-serif', fontSize: '0.7rem',
                    fontWeight: 800, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 4,
                  }}>STEP {s.num}</div>
                  <h3 style={{
                    fontFamily: 'Inter,sans-serif', fontSize: '1.05rem',
                    fontWeight: 700, color: '#fff', marginBottom: 6,
                  }}>{s.title}</h3>
                  <p style={{
                    fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6,
                    fontFamily: 'Inter,sans-serif',
                  }}>{s.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 56 }}>
          <a href="#consultation" className="btn-accent ahover">
            Book My Free Discovery Call <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
