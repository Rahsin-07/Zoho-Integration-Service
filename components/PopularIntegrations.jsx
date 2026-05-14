'use client'
import { useEffect, useRef } from 'react'

const integrations = [
  {
    icon: 'bi-currency-dollar',
    from: 'Zoho CRM',
    to: 'QuickBooks',
    fromColor: '#2563eb',
    toColor: '#16a34a',
    title: 'Zoho CRM ↔ QuickBooks',
    desc: 'Invoices, payments, and contact sync without duplicates. Ideal for service businesses billing recurring clients.',
  },
  {
    icon: 'bi-bag-check',
    from: 'Zoho',
    to: 'Shopify',
    fromColor: '#dc2626',
    toColor: '#84cc16',
    title: 'Zoho ↔ Shopify',
    desc: 'Order, customer, and inventory sync in real time, with abandoned-cart triggers connected to CRM workflows.',
  },
  {
    icon: 'bi-cloud',
    from: 'Salesforce',
    to: 'Zoho CRM',
    fromColor: '#0ea5e9',
    toColor: '#2563eb',
    title: 'Salesforce ↔ Zoho CRM',
    desc: 'Sync leads, contacts, and deals between Salesforce and Zoho CRM in real time, with proper field mapping, workflow alignment, and no duplicate records.',
  },
  {
    icon: 'bi-google',
    from: 'Google Workspace',
    to: 'Zoho',
    fromColor: '#f59e0b',
    toColor: '#2563eb',
    title: 'Google Workspace ↔ Zoho',
    desc: 'Gmail, Calendar, Drive, and Meet connected with CRM, Books, and Desk. Includes single sign-on.',
  },
  {
    icon: 'bi-whatsapp',
    from: 'WhatsApp Business',
    to: 'Zoho CRM',
    fromColor: '#25d366',
    toColor: '#2563eb',
    title: 'WhatsApp Business ↔ Zoho CRM',
    desc: 'Official Cloud API setup, two-way conversations, template approvals, and full message history inside CRM.',
  },
  {
    icon: 'bi-gear-wide-connected',
    from: 'ERP (Tally / SAP)',
    to: 'Zoho',
    fromColor: '#dc2626',
    toColor: '#f59e0b',
    title: 'ERP ↔ Zoho Books & Inventory',
    desc: 'Connect Tally, SAP, NetSuite, or Microsoft Dynamics with Zoho Books and Inventory. Custom middleware where needed.',
  },
]

export default function PopularIntegrations() {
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
    <section id="popular" style={{ background: '#fafaf7', position: 'relative' }} ref={ref}>
      <div className="container">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">Popular integrations</div>
            <h2 className="section-title">
              The integrations clients <span className="grad-blue-red">ask for most</span>
            </h2>
            <p className="section-sub">
              These are found in about <strong style={{ color: '#0b1220' }}>70% of the projects we scope</strong>. We've shipped each of them dozens of times — which means we already know the field-mapping headaches, the OAuth quirks, and the "why is this duplicating?" gotchas before they happen.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {integrations.map((it, i) => (
            <div className="col-md-6 col-lg-4 fade-up" key={it.title} style={{ transitionDelay: `${i * 0.06}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc',
                borderRadius: 20, padding: '30px 28px', height: '100%',
                transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                cursor: 'default', position: 'relative', overflow: 'hidden',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = '0 24px 60px rgba(11,18,32,0.10)'
                  e.currentTarget.style.borderColor = it.fromColor
                  e.currentTarget.querySelector('.int-bridge').style.transform = 'scale(1.08)'
                  e.currentTarget.querySelector('.int-arrow').style.transform = 'translateX(4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                  e.currentTarget.style.borderColor = '#e8e3dc'
                  e.currentTarget.querySelector('.int-bridge').style.transform = ''
                  e.currentTarget.querySelector('.int-arrow').style.transform = ''
                }}
              >
                {/* From → To visual bridge */}
                <div className="int-bridge" style={{
                  display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22,
                  transition: 'transform 0.35s',
                }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: 12,
                    background: `${it.fromColor}15`, color: it.fromColor,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.25rem', flexShrink: 0,
                    border: `1px solid ${it.fromColor}30`,
                  }}>
                    <i className={`bi ${it.icon}`} />
                  </div>
                  <div style={{
                    flex: 1, height: 2,
                    background: `linear-gradient(90deg, ${it.fromColor}, ${it.toColor})`,
                    position: 'relative',
                  }}>
                    <div aria-hidden style={{
                      position: 'absolute', top: -3, right: 0,
                      width: 0, height: 0,
                      borderLeft: `8px solid ${it.toColor}`,
                      borderTop: '4px solid transparent',
                      borderBottom: '4px solid transparent',
                    }} />
                  </div>
                  <div style={{
                    width: 46, height: 46, borderRadius: 12,
                    background: `${it.toColor}15`, color: it.toColor,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem', flexShrink: 0, fontWeight: 800,
                    border: `1px solid ${it.toColor}30`,
                    fontFamily: 'Plus Jakarta Sans,sans-serif',
                  }}>
                    <i className="bi bi-check2" />
                  </div>
                </div>

                <div style={{
                  display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap',
                }}>
                  <span style={{
                    background: `${it.fromColor}15`, color: it.fromColor,
                    fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px',
                    borderRadius: 50, fontFamily: 'Inter,sans-serif',
                  }}>{it.from}</span>
                  <span style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 700, lineHeight: '1.4rem' }}>×</span>
                  <span style={{
                    background: `${it.toColor}15`, color: it.toColor,
                    fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px',
                    borderRadius: 50, fontFamily: 'Inter,sans-serif',
                  }}>{it.to}</span>
                </div>

                <h3 style={{
                  fontSize: '1.08rem', fontWeight: 800, color: '#0b1220',
                  marginBottom: 10, fontFamily: 'Plus Jakarta Sans,sans-serif',
                  lineHeight: 1.3,
                }}>{it.title}</h3>
                <p style={{
                  fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65,
                  marginBottom: 18, fontFamily: 'Inter,sans-serif',
                }}>{it.desc}</p>

                <a href="#consultation" className="link-reveal int-arrow" style={{ transition: 'transform 0.25s' }}>
                  Connect this <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Banner for "don't see yours" */}
        <div className="fade-up" style={{
          marginTop: 44, padding: '28px 32px',
          background: '#fff', border: '1px solid #e8e3dc',
          borderRadius: 20, position: 'relative', overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 18,
        }}>
          <div aria-hidden style={{
            position: 'absolute', top: 0, left: 0, bottom: 0, width: 5,
            background: 'var(--grad-tri)',
          }} />
          <div style={{ flex: 1, minWidth: 260, paddingLeft: 8 }}>
            <h4 style={{
              fontSize: '1.1rem', fontWeight: 800, color: '#0b1220',
              marginBottom: 6, fontFamily: 'Plus Jakarta Sans,sans-serif',
            }}>Don't see yours? We've probably built it.</h4>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: 0, fontFamily: 'Inter,sans-serif' }}>
              If it has an API, we'll connect it. Tell us your stack and we'll map the route.
            </p>
          </div>
          <a href="#consultation" className="btn-primary-custom ahover">
            Tell Us What You Need to Connect <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
