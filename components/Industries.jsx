'use client'
import { useEffect, useRef } from 'react'

const PALETTE = ['#2563eb', '#dc2626', '#f59e0b']

const industries = [
  { icon: 'bi-gear-wide-connected', title: 'Manufacturing & Exports', desc: 'Production tracking, vendor portals, dispatch and QC apps.' },
  { icon: 'bi-building',            title: 'Real Estate & Brokerage', desc: 'Lead-to-sale pipelines, site visits, and owner portals.' },
  { icon: 'bi-bag',                 title: 'D2C & eCommerce',         desc: 'Shopify, Amazon, returns, and franchise dashboards.' },
  { icon: 'bi-heart-pulse',         title: 'Healthcare & Clinics',    desc: 'Patient onboarding, appointment apps, clinic operations.' },
  { icon: 'bi-mortarboard',         title: 'Education & EdTech',      desc: 'Admissions, fee tracking, and student lifecycle apps.' },
  { icon: 'bi-truck',               title: 'Logistics & Fleet',       desc: 'Trip sheets, POD capture, and live driver tracking.' },
  { icon: 'bi-cloud',               title: 'SaaS & B2B Tech',         desc: 'Lead routing, customer onboarding, and renewal automations.' },
  { icon: 'bi-bank',                title: 'Financial Services',      desc: 'KYC apps, loan workflows, and advisor portals.' },
  { icon: 'bi-briefcase',           title: 'Professional Services',   desc: 'Project tracking, time sheets, and client billing.' },
  { icon: 'bi-cup-hot',             title: 'Hospitality',             desc: 'Bookings, guest CRM, F&B operations and feedback loops.' },
  { icon: 'bi-tools',               title: 'Field Service',           desc: 'Mobile-first jobs, geo-tagged visits, offline capture.' },
  { icon: 'bi-boxes',               title: 'Wholesale & Distribution', desc: 'Order entry, stock sync, dealer portals, and credit limits.' },
]

export default function Industries() {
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
    <section id="industries" style={{ background: '#fafaf7', position: 'relative' }} ref={ref}>
      <div className="container">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 760, margin: '0 auto 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Who we serve</span>
          </div>
          <h2 className="section-title">
            Industries we serve with <span className="grad-blue-yellow">Zoho integrations</span>
          </h2>
          <p className="section-sub mx-auto">
            We handle Zoho integrations for businesses across different industries. Our focus is on understanding how your systems, data, and processes work together — so we can connect Zoho seamlessly with the tools you already use.
          </p>
        </div>

        <div className="row g-4">
          {industries.map((ind, i) => {
            const color = PALETTE[i % 3]
            return (
              <div className="col-6 col-md-4 col-lg-3 fade-up" key={ind.title} style={{ transitionDelay: `${i * 0.04}s` }}>
                <div style={{
                  background: '#fff', border: '1px solid #e8e3dc', borderRadius: 16,
                  padding: '24px 22px', height: '100%',
                  transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                  cursor: 'default', position: 'relative', overflow: 'hidden',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-5px)'
                    e.currentTarget.style.boxShadow = `0 18px 50px ${color}1c`
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.querySelector('.ind-icon').style.background = color
                    e.currentTarget.querySelector('.ind-icon').style.color = '#fff'
                    e.currentTarget.querySelector('.ind-icon').style.transform = 'rotate(-6deg) scale(1.05)'
                    e.currentTarget.querySelector('.ind-arrow').style.transform = 'translate(4px,-4px)'
                    e.currentTarget.querySelector('.ind-arrow').style.color = color
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.boxShadow = ''
                    e.currentTarget.style.borderColor = '#e8e3dc'
                    e.currentTarget.querySelector('.ind-icon').style.background = `${color}15`
                    e.currentTarget.querySelector('.ind-icon').style.color = color
                    e.currentTarget.querySelector('.ind-icon').style.transform = ''
                    e.currentTarget.querySelector('.ind-arrow').style.transform = ''
                    e.currentTarget.querySelector('.ind-arrow').style.color = '#cbd5e1'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                    <div className="ind-icon" style={{
                      width: 50, height: 50, borderRadius: 12,
                      background: `${color}15`, color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.3rem', transition: 'all 0.35s',
                    }}>
                      <i className={`bi ${ind.icon}`} />
                    </div>
                    <i className="bi bi-arrow-up-right ind-arrow" style={{
                      color: '#cbd5e1', fontSize: '1.05rem', transition: 'all 0.3s',
                    }} />
                  </div>
                  <h3 style={{
                    fontSize: '0.96rem', fontWeight: 800, color: '#0b1220',
                    marginBottom: 6, fontFamily: 'Plus Jakarta Sans,sans-serif',
                    lineHeight: 1.3,
                  }}>{ind.title}</h3>
                  <p style={{
                    fontSize: '0.82rem', color: '#64748b', lineHeight: 1.55,
                    marginBottom: 0, fontFamily: 'Inter,sans-serif',
                  }}>{ind.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 46 }}>
          <a href="#consultation" className="link-reveal" style={{ fontSize: '0.95rem' }}>
            Don't see your industry? Talk to us <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
