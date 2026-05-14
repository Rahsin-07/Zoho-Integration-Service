'use client'
import { useEffect, useRef } from 'react'

const articles = [
  {
    tag: 'Field notes',
    tagColor: '#2563eb',
    readTime: '6 min read',
    title: 'Why your Zoho CRM keeps duplicating contacts (and how to actually fix it)',
    desc: 'A walkthrough of the four most common dedup bugs we see in client tenants — mismatched email casing, phone format drift, webhook race conditions, and silent merge rules.',
  },
  {
    tag: 'Playbook',
    tagColor: '#dc2626',
    readTime: '8 min read',
    title: 'The 5 OAuth gotchas every Zoho integrator hits at least once',
    desc: 'Token refresh storms, expired scopes, multi-DC redirects, partner-tier limits, and the mysterious "INVALID_OAUTHTOKEN" — what they mean and how we prevent them at scale.',
  },
  {
    tag: 'Tutorial',
    tagColor: '#f59e0b',
    readTime: '10 min read',
    title: 'Deluge patterns for safe two-way sync between Zoho and external APIs',
    desc: 'The conventions we use on every ZoFlowX build — idempotency keys, source-of-truth tagging, retry envelopes, and audit trails — so your next developer can read what was written six months ago.',
  },
]

export default function Resources() {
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
    <section id="resources" style={{ background: '#fafaf7' }} ref={ref}>
      <div className="container">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">Insights & playbooks</div>
            <h2 className="section-title">Latest <span className="grad-blue-red">insights</span></h2>
            <p className="section-sub">
              Field notes, integration patterns, and the occasional rant about why your CRM keeps duplicating contacts. Written by the people doing the work — not the marketing team.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <a href="#" className="btn-outline-custom ahover">Read all insights <i className="bi bi-arrow-right" /></a>
          </div>
        </div>

        <div className="row g-4">
          {articles.map((a, i) => (
            <div className="col-md-6 col-lg-4 fade-up" key={a.title} style={{ transitionDelay: `${i * 0.08}s` }}>
              <a href="#" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div style={{
                  background: '#fff', border: '1px solid #e8e3dc', borderRadius: 20,
                  padding: 0, height: '100%',
                  transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                  overflow: 'hidden', display: 'flex', flexDirection: 'column',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    e.currentTarget.style.boxShadow = `0 24px 60px ${a.tagColor}1c`
                    e.currentTarget.style.borderColor = a.tagColor
                    e.currentTarget.querySelector('.art-banner').style.opacity = '1'
                    e.currentTarget.querySelector('.art-banner').style.transform = 'scale(1.02)'
                    e.currentTarget.querySelector('.art-arrow').style.transform = 'translateX(5px)'
                    e.currentTarget.querySelector('.art-arrow').style.color = a.tagColor
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.boxShadow = ''
                    e.currentTarget.style.borderColor = '#e8e3dc'
                    e.currentTarget.querySelector('.art-banner').style.opacity = '0.55'
                    e.currentTarget.querySelector('.art-banner').style.transform = ''
                    e.currentTarget.querySelector('.art-arrow').style.transform = ''
                    e.currentTarget.querySelector('.art-arrow').style.color = '#94a3b8'
                  }}
                >
                  <div className="art-banner" style={{
                    height: 120,
                    background: `linear-gradient(135deg, ${a.tagColor}26, ${a.tagColor}08)`,
                    position: 'relative', opacity: 0.55,
                    transition: 'opacity 0.35s, transform 0.35s', overflow: 'hidden',
                  }}>
                    <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.4 }} className="dot-grid" />
                    <div style={{
                      position: 'absolute', bottom: 16, left: 20,
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      background: a.tagColor, color: '#fff',
                      fontSize: '0.7rem', fontWeight: 800, letterSpacing: 1.2,
                      textTransform: 'uppercase', padding: '5px 13px', borderRadius: 50,
                      fontFamily: 'Inter,sans-serif',
                    }}>{a.tag}</div>
                    <div style={{
                      position: 'absolute', top: 16, right: 20,
                      fontSize: '0.75rem', color: '#64748b',
                      fontFamily: 'Inter,sans-serif',
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                      background: 'rgba(255,255,255,0.7)', padding: '4px 10px', borderRadius: 50,
                    }}>
                      <i className="bi bi-clock" /> {a.readTime}
                    </div>
                  </div>
                  <div style={{ padding: 28, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{
                      fontSize: '1.05rem', fontWeight: 800, color: '#0b1220',
                      marginBottom: 12, lineHeight: 1.4,
                      fontFamily: 'Plus Jakarta Sans,sans-serif',
                    }}>{a.title}</h3>
                    <p style={{
                      fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65,
                      marginBottom: 18, fontFamily: 'Inter,sans-serif', flex: 1,
                    }}>{a.desc}</p>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      fontSize: '0.85rem', fontWeight: 800, color: '#0b1220',
                      fontFamily: 'Plus Jakarta Sans,sans-serif', marginTop: 'auto',
                    }}>
                      Read article <i className="bi bi-arrow-right art-arrow" style={{ color: '#94a3b8', transition: 'all 0.25s' }} />
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
