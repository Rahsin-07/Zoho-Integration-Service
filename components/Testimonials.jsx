'use client'
import { useEffect, useRef } from 'react'

const testimonials = [
  {
    initials: 'KS', color: '#2563eb', name: 'Karthik S.', role: 'Operations Director, Chennai Exporter',
    text: "ZoFlowX didn't just sync our systems — they redrew our data flow. CRM, Books and Tally now agree on every customer, every quarter. Audit cycles dropped from days to hours.",
  },
  {
    initials: 'AM', color: '#dc2626', name: 'Aisha M.', role: 'COO, Real Estate Developer',
    text: "We were drowning in WhatsApp DMs no one tracked. The team wired WhatsApp Cloud API into our Zoho CRM with proper templates and full history. We didn't lose a single lead last quarter.",
  },
  {
    initials: 'RV', color: '#f59e0b', name: 'Rohit V.', role: 'Founder, Logistics Startup',
    text: "Arul's team treats integrations like a craft, not a checkbox. They wrote Deluge I can actually read, documented every webhook, and stuck around past launch. Rare in this industry.",
  },
]

export default function Testimonials() {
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
    <section id="testimonials" style={{ background: '#fafaf7', position: 'relative' }} ref={ref}>
      <div className="container">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 760, margin: '0 auto 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Client voices</span>
          </div>
          <h2 className="section-title">
            Words from teams who stopped <span className="grad-red-yellow">fighting their stack</span>
          </h2>
          <p className="section-sub mx-auto">
            These are real experiences from teams who fixed their Zoho setup and integrations. They share what changed in their daily work after everything started running smoothly.
          </p>
        </div>

        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div className="col-md-6 col-lg-4 fade-up" key={t.name} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
                padding: '38px 32px', height: '100%', position: 'relative',
                transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)', overflow: 'hidden',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = `0 24px 60px ${t.color}26`
                  e.currentTarget.style.borderColor = t.color
                  e.currentTarget.querySelector('.t-bar').style.transform = 'scaleX(1)'
                  e.currentTarget.querySelector('.t-quote').style.color = `${t.color}22`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                  e.currentTarget.style.borderColor = '#e8e3dc'
                  e.currentTarget.querySelector('.t-bar').style.transform = 'scaleX(0)'
                  e.currentTarget.querySelector('.t-quote').style.color = '#eff6ff'
                }}
              >
                <div className="t-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: t.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.4s ease-out',
                }} />
                <div className="t-quote" aria-hidden style={{
                  position: 'absolute', top: 22, right: 28,
                  fontSize: '6rem', fontFamily: 'Georgia,serif', color: '#eff6ff',
                  lineHeight: 1, pointerEvents: 'none', transition: 'color 0.4s',
                }}>"</div>
                <div style={{ color: '#f59e0b', marginBottom: 18, fontSize: '0.95rem', letterSpacing: 1, position: 'relative' }}>★★★★★</div>
                <p style={{
                  fontSize: '0.95rem', color: '#334155', lineHeight: 1.75,
                  marginBottom: 28, fontFamily: 'Inter,sans-serif', position: 'relative',
                }}>{t.text}</p>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  paddingTop: 20, borderTop: '1px solid #f1ece6',
                }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}cc)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                    color: '#fff', fontSize: '0.95rem',
                    boxShadow: `0 8px 22px ${t.color}55`,
                  }}>{t.initials}</div>
                  <div>
                    <div style={{
                      fontWeight: 800, fontSize: '0.93rem', color: '#0b1220',
                      fontFamily: 'Plus Jakarta Sans,sans-serif',
                    }}>{t.name}</div>
                    <div style={{
                      fontSize: '0.78rem', color: '#64748b',
                      fontFamily: 'Inter,sans-serif',
                    }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
