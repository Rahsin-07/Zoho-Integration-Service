'use client'
import { useEffect, useRef } from 'react'

const testimonials = [
  {
    initials: 'SV', color: '#2563eb', name: 'Shijith V R', role: 'Kumari Pitshop',
    text: "We run a bike and car accessories shop and were looking for a better way to manage our billing and inventory. A friend suggested this team, and they walked us through Zoho Books and Zoho Inventory in \u2026",
  },
  {
    initials: 'SS', color: '#dc2626', name: 'Sankara Subramanian A', role: 'TN Spaces',
    text: "Thanks a ton Mr. Arul & ZoFlowX team!! ZoFlowX sets a benchmark as one of the best Zoho partners in Chennai. Their expertise, strategic approach, and customer-first mindset make them a trusted Zoho\u2026",
  },
  {
    initials: 'KP', color: '#f59e0b', name: 'Kishore PA', role: 'Cflow | Cavintek',
    text: "We partnered with ZoFlowX at Cflow (Cavintek) for our Zoho CRM implementation, and the experience has been outstanding. The team at ZoFlowX listens, understands your exact requirement, and comes bac\u2026",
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
            <div className="col-md-6 col-lg-4 fade-up" key={t.name} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
                padding: '34px 30px', height: '100%', position: 'relative',
                transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)', overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = `0 24px 60px ${t.color}26`
                  e.currentTarget.style.borderColor = t.color
                  e.currentTarget.querySelector('.t-bar').style.transform = 'scaleX(1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                  e.currentTarget.style.borderColor = '#e8e3dc'
                  e.currentTarget.querySelector('.t-bar').style.transform = 'scaleX(0)'
                }}
              >
                <div className="t-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: t.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.4s ease-out',
                }} />

                {/* Red quote mark */}
                <i className="bi bi-quote" aria-hidden style={{
                  color: '#dc2626', fontSize: '2.6rem', lineHeight: 1,
                  marginBottom: 10, display: 'block',
                }} />

                {/* Gold stars */}
                <div style={{ color: '#f59e0b', marginBottom: 18, fontSize: '0.95rem', letterSpacing: 1 }}>★★★★★</div>

                {/* Italic body */}
                <p style={{
                  fontSize: '0.95rem', color: '#334155', lineHeight: 1.75,
                  marginBottom: 18, fontFamily: 'Inter,sans-serif', fontStyle: 'italic',
                }}>{t.text}</p>

                {/* Read full review */}
                <a href="#" style={{
                  fontSize: '0.88rem', fontWeight: 700, color: '#2563eb',
                  textDecoration: 'none', fontFamily: 'Inter,sans-serif',
                  display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 22,
                }}>
                  Read full review <i className="bi bi-chevron-right" style={{ fontSize: '0.72rem' }} />
                </a>

                <div style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  paddingTop: 20, borderTop: '1px solid #f1ece6', marginTop: 'auto',
                }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}cc)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Inter,sans-serif', fontWeight: 800,
                    color: '#fff', fontSize: '0.95rem',
                    boxShadow: `0 8px 22px ${t.color}55`, flexShrink: 0,
                  }}>{t.initials}</div>
                  <div>
                    <div style={{
                      fontWeight: 800, fontSize: '0.93rem', color: '#0b1220',
                      fontFamily: 'Inter,sans-serif',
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
