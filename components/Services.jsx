'use client'
import { useEffect, useRef } from 'react'

// 9 services from the content brief. Each card cycles through brand-blue/red/yellow.
const PALETTE = ['#2563eb', '#dc2626', '#f59e0b']

const services = [
  {
    num: '01', tag: 'Core', icon: 'bi-diagram-3',
    title: 'Zoho CRM Integration Services',
    desc: 'Sync leads, deals, and contacts to the tools your sales team uses — Gmail, WhatsApp Business, LinkedIn, your website forms, and your billing system. Real-time, two-way, with zero duplicates.',
    cta: 'Connect My CRM',
  },
  {
    num: '02', tag: 'Engineering', icon: 'bi-braces',
    title: 'Zoho REST API Development',
    desc: 'Custom Zoho API integration built around your business — secure endpoints, OAuth 2.0 authentication, rate-limit-aware retries, and middleware that won\'t fall over the first time traffic spikes.',
    cta: 'Get an API Blueprint',
  },
  {
    num: '03', tag: 'Logic', icon: 'bi-code-slash',
    title: 'Zoho Deluge Scripting Services',
    desc: 'Approval flows, complex calculations, conditional notifications, custom buttons, scheduled functions — anything Zoho\'s no-code builder can\'t quite reach. Written cleanly, documented, and version-controlled.',
    cta: 'Brief Our Deluge Team',
  },
  {
    num: '04', tag: 'Connect', icon: 'bi-plug',
    title: 'Zoho Third-Party App Integration',
    desc: 'Native connector setup or custom builds — Shopify, WooCommerce, QuickBooks, Xero, Tally, Razorpay, Stripe, Slack, Microsoft 365, Google Workspace, WhatsApp Business. If it has an API, we\'ll integrate it.',
    cta: 'Connect My Tools',
  },
  {
    num: '05', tag: 'Automate', icon: 'bi-lightning-charge',
    title: 'Zoho Flow Automation',
    desc: 'No-code Zoho Flow configuration for marketing, ops, and customer-success workflows. Automations that trigger on 800+ apps, with proper error logging and fallback handling — not brittle.',
    cta: 'Audit My Workflows',
  },
  {
    num: '06', tag: 'Migrate', icon: 'bi-arrow-left-right',
    title: 'Zoho Data Migration Services',
    desc: 'Coming from Salesforce, HubSpot, Pipedrive, Freshsales or a legacy CRM? We handle field mapping, data cleansing, deduplication, history preservation and zero-downtime cutover.',
    cta: 'Plan My Migration',
  },
  {
    num: '07', tag: 'Build', icon: 'bi-app-indicator',
    title: 'Zoho Creator API Integration',
    desc: 'Custom apps in Zoho Creator that connect to your CRM, Books, and external systems. Field service apps, inspection forms, vendor portals, internal dashboards — built and integrated end-to-end.',
    cta: 'Build My Custom App',
  },
  {
    num: '08', tag: 'Enterprise', icon: 'bi-buildings',
    title: 'Zoho One Implementation Setup',
    desc: 'All Zoho One applications (CRM, Books, Desk, Inventory, Projects, Analytics) configured and integrated to your team\'s way of working — not a template.',
    cta: 'Set Up My Zoho One',
  },
  {
    num: '09', tag: 'Support', icon: 'bi-people',
    title: 'Hire Zoho Integration Experts',
    desc: 'Need ongoing capacity? Hire a Zoho integration expert from us on a retainer — fractional, dedicated, or project-based. Onboard in days, not months.',
    cta: 'Hire an Expert',
  },
]

function ServiceCard({ s, color, delay }) {
  return (
    <div className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${delay}s` }}>
      <div className="svc-card" style={{
        background: '#fff', border: '1px solid #e8e3dc', borderRadius: 20,
        padding: '32px 28px', height: '100%',
        transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
        cursor: 'default', position: 'relative', overflow: 'hidden',
      }}
        onMouseEnter={e => {
          const el = e.currentTarget
          el.style.transform = 'translateY(-6px)'
          el.style.boxShadow = `0 24px 60px ${color}26`
          el.style.borderColor = color
          el.querySelector('.svc-glow').style.opacity = '1'
          el.querySelector('.svc-icon').style.background = color
          el.querySelector('.svc-icon').style.color = '#fff'
          el.querySelector('.svc-icon').style.transform = 'rotate(-6deg) scale(1.06)'
          el.querySelector('.svc-cta').style.color = color
          el.querySelector('.svc-cta').style.gap = '12px'
          el.querySelector('.svc-tag').style.background = color
          el.querySelector('.svc-tag').style.color = '#fff'
          el.querySelector('.svc-bar').style.transform = 'scaleX(1)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget
          el.style.transform = ''
          el.style.boxShadow = ''
          el.style.borderColor = '#e8e3dc'
          el.querySelector('.svc-glow').style.opacity = '0'
          el.querySelector('.svc-icon').style.background = `${color}15`
          el.querySelector('.svc-icon').style.color = color
          el.querySelector('.svc-icon').style.transform = ''
          el.querySelector('.svc-cta').style.color = '#0b1220'
          el.querySelector('.svc-cta').style.gap = '8px'
          el.querySelector('.svc-tag').style.background = `${color}15`
          el.querySelector('.svc-tag').style.color = color
          el.querySelector('.svc-bar').style.transform = 'scaleX(0)'
        }}
      >
        <div className="svc-bar" aria-hidden style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: color, transform: 'scaleX(0)', transformOrigin: 'left',
          transition: 'transform 0.4s ease-out',
        }} />
        <div className="svc-glow" aria-hidden style={{
          position: 'absolute', top: -60, right: -60, width: 200, height: 200,
          borderRadius: '50%', background: `radial-gradient(circle, ${color}26, transparent 70%)`,
          opacity: 0, transition: 'opacity 0.35s', pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, position: 'relative' }}>
          <div className="svc-icon" style={{
            width: 54, height: 54, borderRadius: 14,
            background: `${color}15`, color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.45rem', transition: 'all 0.3s',
          }}>
            <i className={`bi ${s.icon}`} />
          </div>
          <div style={{
            fontFamily: 'Plus Jakarta Sans,sans-serif', fontSize: '0.85rem',
            fontWeight: 800, color: '#cbd5e1', letterSpacing: 1.5,
          }}>{s.num}</div>
        </div>

        <span className="svc-tag" style={{
          display: 'inline-block', background: `${color}15`, color,
          fontSize: '0.66rem', fontWeight: 800, letterSpacing: 1.5,
          textTransform: 'uppercase', padding: '4px 10px', borderRadius: 50,
          marginBottom: 12, fontFamily: 'Inter,sans-serif', transition: 'all 0.3s',
        }}>{s.tag}</span>

        <h3 style={{
          fontSize: '1.12rem', fontWeight: 800, marginBottom: 12,
          color: '#0b1220', fontFamily: 'Plus Jakarta Sans,sans-serif', lineHeight: 1.3,
        }}>{s.title}</h3>

        <p style={{
          fontSize: '0.9rem', color: '#64748b', lineHeight: 1.7,
          marginBottom: 22, fontFamily: 'Inter,sans-serif',
        }}>{s.desc}</p>

        <a href="#consultation" className="svc-cta" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontSize: '0.85rem', fontWeight: 700, color: '#0b1220',
          textDecoration: 'none', fontFamily: 'Plus Jakarta Sans,sans-serif',
          transition: 'all 0.25s',
        }}>
          {s.cta} <i className="bi bi-arrow-right" />
        </a>
      </div>
    </div>
  )
}

export default function Services() {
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
    <section id="services" style={{ background: '#fafaf7', position: 'relative' }} ref={ref}>
      <div className="container">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">What we build</div>
            <h2 className="section-title">
              Zoho integration services, <span className="grad-blue-red">end-to-end</span>
            </h2>
            <p className="section-sub">
              From a single Zoho CRM integration with your accounting software to a complete Zoho One implementation for sales, finance and operations — we scope it, build it, test it, and stay on for support. No outsourcing. No handing you a Loom video and running away.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} color={PALETTE[i % 3]} delay={i * 0.06} />
          ))}
        </div>

        {/* CTA Banner */}
        <div className="fade-up" style={{
          background: 'linear-gradient(135deg, #0b1220 0%, #1e3a8a 100%)',
          borderRadius: 24, padding: '44px 40px', marginTop: 50,
          position: 'relative', overflow: 'hidden',
        }}>
          <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.2 }} className="dot-grid-light" />
          <div aria-hidden style={{
            position: 'absolute', top: '-40%', right: '-10%', width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(220,38,38,0.28), transparent 65%)', filter: 'blur(40px)',
          }} />
          <div aria-hidden style={{
            position: 'absolute', bottom: '-40%', left: '-10%', width: 360, height: 360,
            background: 'radial-gradient(circle, rgba(245,158,11,0.22), transparent 65%)', filter: 'blur(40px)',
          }} />
          <div className="row align-items-center position-relative g-4">
            <div className="col-lg-8">
              <div style={{
                fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.5px',
                textTransform: 'uppercase', color: '#f59e0b', marginBottom: 12,
              }}>Don't see your stack?</div>
              <h3 style={{
                color: '#fff', fontFamily: 'Plus Jakarta Sans,sans-serif',
                fontSize: 'clamp(1.4rem, 2.4vw, 1.95rem)', marginBottom: 8,
                lineHeight: 1.2, letterSpacing: '-0.015em',
              }}>
                Tell us what you need to connect — we've probably built it.
              </h3>
              <p style={{
                color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem',
                marginBottom: 0, fontFamily: 'Inter,sans-serif',
              }}>
                30-minute free audit. Walk away with a written integration plan and fixed cost.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a href="#consultation" className="btn-accent ahover">
                Book My Free Audit <i className="bi bi-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
