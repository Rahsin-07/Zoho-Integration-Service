'use client'
import { useEffect, useRef } from 'react'

const cases = [
  {
    industry: 'Manufacturing',
    icon: 'bi-gear-wide-connected',
    title: 'Zoho CRM ↔ Tally + QuickBooks for a Multi-Plant Exporter',
    gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    accent: '#2563eb',
    stack: ['Zoho CRM', 'Tally', 'QuickBooks', 'Zoho Books'],
    metrics: [{ num: '70%', label: 'Faster invoice cycle' }, { num: '0', label: 'Duplicate records' }],
    desc: 'Replaced manual data entry between sales, finance and Tally with a real-time middleware. Quotes flow CRM → Books → Tally; payments reconcile back automatically.',
  },
  {
    industry: 'Real Estate',
    icon: 'bi-building',
    title: 'Salesforce → Zoho CRM Migration + WhatsApp Routing',
    gradient: 'linear-gradient(135deg, #dc2626, #b91c1c)',
    accent: '#dc2626',
    stack: ['Salesforce', 'Zoho CRM', 'WhatsApp API', 'Razorpay'],
    metrics: [{ num: '2.4×', label: 'Site visits per agent' }, { num: '38%', label: 'Faster deal closure' }],
    desc: 'Full migration from Salesforce with history preserved, then layered WhatsApp Cloud API for two-way conversations and Razorpay token integration for site-visit fees.',
  },
  {
    industry: 'Logistics',
    icon: 'bi-truck',
    title: 'Zoho Creator + Books + Driver App for a Fleet Operator',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    accent: '#f59e0b',
    stack: ['Zoho Creator', 'Zoho Books', 'Maps API', 'Deluge'],
    metrics: [{ num: '90%', label: 'Less paperwork' }, { num: '24h', label: 'Faster invoicing' }],
    desc: 'Drivers capture trip data, fuel, and signed PODs on mobile. The back office sees live dashboards and triggers Books invoices automatically on POD upload.',
  },
]

export default function CaseStudies() {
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
    <section id="case-studies" style={{ background: '#fff' }} ref={ref}>
      <div className="container">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">Proof, not promises</div>
            <h2 className="section-title">
              Recent <span className="grad-blue-red">work</span>
            </h2>
            <p className="section-sub">
              A small slice of what we've shipped this year. Industries vary. The pattern doesn't: get the integration right, and the metrics fix themselves.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <a href="#" className="btn-outline-custom ahover">View all case studies <i className="bi bi-arrow-right" /></a>
          </div>
        </div>

        <div className="row g-4">
          {cases.map((c, i) => (
            <div className="col-md-6 col-lg-4 fade-up" key={c.title} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc',
                borderRadius: 22, overflow: 'hidden',
                transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                height: '100%', display: 'flex', flexDirection: 'column',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = `0 24px 60px ${c.accent}26`
                  e.currentTarget.style.borderColor = c.accent
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                  e.currentTarget.style.borderColor = '#e8e3dc'
                }}
              >
                <div style={{ background: c.gradient, padding: '28px 30px', color: '#fff', position: 'relative', overflow: 'hidden' }}>
                  <div aria-hidden style={{ position: 'absolute', top: -50, right: -50, width: 170, height: 170, borderRadius: '50%', background: 'rgba(255,255,255,0.13)' }} />
                  <div aria-hidden style={{ position: 'absolute', bottom: -40, left: -40, width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className={`bi ${c.icon}`} />
                    </div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '1.8px', textTransform: 'uppercase', opacity: 0.9, fontFamily: 'Inter,sans-serif' }}>{c.industry}</div>
                  </div>
                  <h3 style={{ position: 'relative', fontSize: '1.1rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans,sans-serif', lineHeight: 1.35, marginBottom: 0 }}>{c.title}</h3>
                </div>

                <div style={{ padding: '26px 30px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  {/* Stack chips */}
                  <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
                    {c.stack.map(s => (
                      <span key={s} style={{
                        background: '#f6f1ea', border: '1px solid #e8e3dc',
                        color: '#475569', fontSize: '0.7rem', fontWeight: 700,
                        padding: '3px 9px', borderRadius: 50, fontFamily: 'Inter,sans-serif',
                      }}>{s}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 18, paddingBottom: 18, borderBottom: '1px dashed #e8e3dc' }}>
                    {c.metrics.map(m => (
                      <div key={m.label}>
                        <div className="grad-num" style={{ fontSize: '1.7rem', lineHeight: 1 }}>{m.num}</div>
                        <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 4, fontFamily: 'Inter,sans-serif' }}>{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65, marginBottom: 16, fontFamily: 'Inter,sans-serif', flex: 1 }}>{c.desc}</p>
                  <a href="#" className="link-reveal" style={{ marginTop: 'auto' }}>
                    Read the full story <i className="bi bi-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
