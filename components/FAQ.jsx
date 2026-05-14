'use client'
import { useState, useEffect, useRef } from 'react'

const faqs = [
  {
    q: 'How long does a typical Zoho integration project take?',
    a: '2–3 weeks end-to-end for a single integration (e.g., Zoho CRM ↔ QuickBooks) — discovery, build, test, and go-live. Full Zoho One implementation with multiple integrations takes 4–8 weeks based on scope. We give you a firm timeline after the discovery call — no "it depends" for billing.',
  },
  {
    q: 'Are you a certified Zoho partner?',
    a: 'Yes. We\'re a certified Zoho partner in India, certified across Zoho CRM, Zoho Books, Zoho Creator and Zoho Analytics. That means partner-tier support escalation, early access to feature releases, and (often) more favourable licensing terms than going direct.',
  },
  {
    q: 'Do you handle Zoho integrations with custom in-house systems?',
    a: 'All the time. We build secure middleware, custom Zoho REST API integrations, webhook handlers, and OAuth 2.0 flows. We can connect to any internal system with any kind of API (REST, SOAP, GraphQL) cleanly. If there\'s no API, we can find a path — database-level sync, scheduled file imports, etc.',
  },
  {
    q: 'What\'s the difference between Zoho Flow and a custom Zoho API integration?',
    a: 'For simple trigger-based no-code workflows (new contact in CRM → add to Mailchimp), Zoho Flow is great. For complex business rules, high data volume, two-way sync with conflict resolution, audit logging, and anything that needs to scale reliably — you want a custom Zoho API integration. We use both, and we\'re honest about which one your use case needs.',
  },
  {
    q: 'Do you offer ongoing Zoho support after launch?',
    a: 'Yes. Every project includes 30 days of hyper-care free. After that, most clients move to a monthly retainer (from a few hours per month) covering new feature requests, optimisations, and quick response to anything Zoho changes on their end.',
  },
  {
    q: 'Can you migrate us from Salesforce, HubSpot, or another CRM to Zoho?',
    a: 'Yes — we\'ve done it many times. Full Zoho data migration services including field mapping, history preservation, deduplication, and (when needed) a hybrid running period where both systems work in parallel for a few weeks while your team gets comfortable.',
  },
  {
    q: 'How do you handle data security during integration?',
    a: 'OAuth 2.0 authentication, encrypted credential storage, role-based access control, audit logging, and sandbox testing before any production deployment. We\'re happy to sign NDAs and DPAs upfront, and we\'ll work with your compliance needs — GDPR, ISO 27001, HIPAA, whichever applies.',
  },
  {
    q: 'Why pick ZoFlowX over a freelancer or a bigger agency?',
    a: 'Freelancers tend to disappear when things break in production. Big agencies tend to put your project on a junior\'s plate while a senior shows up only for sales calls. We\'re sized to give you senior attention without enterprise overhead — and being a certified Zoho partner means we have direct support channels you don\'t.',
  },
  {
    q: 'Which Zoho apps can be integrated with third-party tools?',
    a: 'Zoho CRM, Books, Inventory, Desk, Analytics and Projects are all integration-ready. Popular third-party integrations include Shopify, QuickBooks, Salesforce, Slack, Google Workspace, WhatsApp Business, and most payment gateways.',
  },
  {
    q: 'Do I need coding knowledge to set up Zoho integrations?',
    a: 'Not always. Simple integrations can be configured using Zoho Flow or Zapier with no code required. But for custom or complex integrations — API-based work, two-way data sync, conflict resolution — you\'ll need a developer or a certified Zoho integration partner.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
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
    <section id="faq" style={{ background: '#fff' }} ref={ref}>
      <div className="container">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 760, margin: '0 auto 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Common questions</span>
          </div>
          <h2 className="section-title">
            The stuff people <span className="grad-blue-red">always ask</span>
          </h2>
          <p className="section-sub mx-auto">
            If you don't see your question here, just send it to us directly. We answer within one business day — no chatbot, no form-letter responses.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="fade-up">
              {faqs.map((faq, i) => {
                const isOpen = open === i
                return (
                  <div key={i} style={{
                    border: `1px solid ${isOpen ? '#2563eb' : '#e8e3dc'}`,
                    borderRadius: 16, marginBottom: 12, overflow: 'hidden',
                    background: '#fff',
                    boxShadow: isOpen ? '0 14px 38px rgba(37,99,235,0.10)' : 'none',
                    transition: 'all 0.3s',
                  }}>
                    <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                      width: '100%', textAlign: 'left', background: 'transparent',
                      border: 'none', padding: '22px 26px',
                      fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700,
                      fontSize: '0.98rem', color: isOpen ? '#2563eb' : '#0b1220',
                      cursor: 'pointer', display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', gap: 16, transition: 'color 0.2s',
                    }}
                      onMouseEnter={e => { if (!isOpen) e.currentTarget.style.color = '#2563eb' }}
                      onMouseLeave={e => { if (!isOpen) e.currentTarget.style.color = '#0b1220' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
                        <span style={{
                          fontFamily: 'Plus Jakarta Sans,sans-serif', fontSize: '0.78rem',
                          fontWeight: 800,
                          color: isOpen ? '#2563eb' : '#94a3b8',
                          letterSpacing: 1, minWidth: 22,
                        }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {faq.q}
                      </span>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: isOpen ? 'var(--grad-tri)' : '#f6f1ea',
                        color: isOpen ? '#fff' : '#334155',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.88rem', flexShrink: 0,
                        transition: 'all 0.3s',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                      }}>
                        <i className="bi bi-plus-lg" />
                      </div>
                    </button>
                    <div style={{
                      maxHeight: isOpen ? 400 : 0,
                      overflow: 'hidden',
                      transition: 'max-height 0.45s ease',
                    }}>
                      <div style={{
                        padding: '0 26px 24px 62px', fontSize: '0.93rem',
                        color: '#475569', lineHeight: 1.75, fontFamily: 'Inter,sans-serif',
                      }}>{faq.a}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="fade-up text-center" style={{
              marginTop: 32, padding: '24px',
              background: '#f6f1ea', borderRadius: 16,
              border: '1px solid #e8e3dc',
            }}>
              <div style={{
                fontSize: '0.92rem', color: '#475569', marginBottom: 14,
                fontFamily: 'Inter,sans-serif',
              }}>Still have questions?</div>
              <a href="#consultation" className="btn-gradient ahover">
                Ask Your Specific Question <i className="bi bi-arrow-right" />
              </a>
            </div>

            {/* Related pages */}
            <div className="fade-up" style={{ marginTop: 44 }}>
              <h4 style={{
                fontSize: '0.78rem', fontWeight: 700, color: '#64748b',
                marginBottom: 16, fontFamily: 'Inter,sans-serif',
                letterSpacing: 1.8, textTransform: 'uppercase',
              }}>Related Pages</h4>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {['Zoho CRM Data Migration', 'Zoho Customization Services', 'Zoho CRM Customization'].map((page, i) => {
                  const colors = ['#2563eb', '#dc2626', '#f59e0b']
                  const c = colors[i % 3]
                  return (
                    <a key={page} href="#"
                      style={{
                        background: `${c}10`, color: c,
                        padding: '10px 20px', borderRadius: 50,
                        fontSize: '0.86rem', fontWeight: 700, textDecoration: 'none',
                        transition: 'all 0.25s', fontFamily: 'Inter,sans-serif',
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                        border: `1px solid ${c}30`,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = c; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 22px ${c}55` }}
                      onMouseLeave={e => { e.currentTarget.style.background = `${c}10`; e.currentTarget.style.color = c; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'none' }}
                    >{page} <i className="bi bi-arrow-up-right" style={{ fontSize: '0.75rem' }} /></a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
