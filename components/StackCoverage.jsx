'use client'
import { useEffect, useRef } from 'react'

const PALETTE = ['#2563eb', '#dc2626', '#f59e0b']

const apps = [
  { icon: 'bi-diagram-3',        name: 'Zoho CRM',       desc: 'Pipeline automation, lead scoring, custom modules, and deep API integration with sales tools.' },
  { icon: 'bi-journal-text',     name: 'Zoho Books',     desc: 'Two-way Zoho Books accounting integration with payment gateways, banks, and your CRM.' },
  { icon: 'bi-headset',          name: 'Zoho Desk',      desc: 'Helpdesk wired into CRM, WhatsApp Business, and email — so support sees the full customer.' },
  { icon: 'bi-bar-chart-line',   name: 'Zoho Analytics', desc: 'Unified dashboards pulling from CRM, Books, Desk, and external warehouses via Zoho REST API.' },
  { icon: 'bi-app-indicator',    name: 'Zoho Creator',   desc: 'Low-code apps with Deluge logic, integrated to CRM, ERP, and any third-party API you need.' },
  { icon: 'bi-boxes',            name: 'Zoho Inventory', desc: 'Real-time stock sync with Shopify, Amazon, WooCommerce, and warehouse management systems.' },
  { icon: 'bi-kanban',           name: 'Zoho Projects',  desc: 'Task automation tied to deal stages in CRM and revenue events in Books — one source of truth.' },
  { icon: 'bi-lightning-charge', name: 'Zoho Flow',      desc: 'No-code orchestration across 800+ apps, with custom Deluge nodes for the edge cases.' },
]

export default function StackCoverage() {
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
    <section id="stack" style={{ background: '#fff', position: 'relative', overflow: 'hidden' }} ref={ref}>
      {/* subtle tri-color top glow */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 6,
        background: 'var(--grad-tri)', opacity: 0.6, borderRadius: 6,
      }} />

      <div className="container">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 760, margin: '0 auto 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Stack coverage</span>
          </div>
          <h2 className="section-title">
            Every Zoho product. <span className="grad-red-yellow">Properly connected.</span>
          </h2>
          <p className="section-sub mx-auto">
            We work with all the Zoho One modules, and we know which ones need to communicate with which, where the pitfalls are, and how to configure them so that finance, sales, and ops aren't at war over data.
          </p>
        </div>

        <div className="row g-4">
          {apps.map((app, i) => {
            const color = PALETTE[i % 3]
            return (
              <div className="col-md-6 col-lg-3 fade-up" key={app.name} style={{ transitionDelay: `${i * 0.05}s` }}>
                <div style={{
                  background: '#fff', border: '1px solid #e8e3dc',
                  borderRadius: 18, padding: '26px 22px', height: '100%',
                  transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                  cursor: 'default', position: 'relative', overflow: 'hidden',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    e.currentTarget.style.boxShadow = `0 22px 50px ${color}22`
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.querySelector('.stk-icon').style.background = color
                    e.currentTarget.querySelector('.stk-icon').style.color = '#fff'
                    e.currentTarget.querySelector('.stk-icon').style.transform = 'rotate(-6deg) scale(1.06)'
                    e.currentTarget.querySelector('.stk-bar').style.transform = 'scaleX(1)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.boxShadow = ''
                    e.currentTarget.style.borderColor = '#e8e3dc'
                    e.currentTarget.querySelector('.stk-icon').style.background = `${color}15`
                    e.currentTarget.querySelector('.stk-icon').style.color = color
                    e.currentTarget.querySelector('.stk-icon').style.transform = ''
                    e.currentTarget.querySelector('.stk-bar').style.transform = 'scaleX(0)'
                  }}
                >
                  <div className="stk-bar" aria-hidden style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
                    background: color, transform: 'scaleX(0)', transformOrigin: 'left',
                    transition: 'transform 0.4s ease-out',
                  }} />
                  <div className="stk-icon" style={{
                    width: 52, height: 52, borderRadius: 12,
                    background: `${color}15`, color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', transition: 'all 0.35s', marginBottom: 16,
                  }}>
                    <i className={`bi ${app.icon}`} />
                  </div>
                  <h3 style={{
                    fontSize: '1.02rem', fontWeight: 800, color: '#0b1220',
                    marginBottom: 8, fontFamily: 'Plus Jakarta Sans,sans-serif',
                  }}>{app.name}</h3>
                  <p style={{
                    fontSize: '0.86rem', color: '#64748b', lineHeight: 1.65,
                    marginBottom: 0, fontFamily: 'Inter,sans-serif',
                  }}>{app.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 44 }}>
          <a href="#consultation" className="btn-gradient ahover">
            Connect My Zoho Apps <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
