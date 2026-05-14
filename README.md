# ZoFlowX — Zoho Integration Services (v4)

A more modern, interactive, premium version of the ZoFlowX marketing site, focused on the **Zoho Integration Services** landing page. Built on Next.js 14 + Bootstrap 5.

## What changed from v3

### Design system
- **New tri-color palette** inspired by the X in the ZoFlowX logo:
  - Brand Blue: `#2563eb`
  - Brand Red: `#dc2626`
  - Brand Yellow: `#f59e0b`
- Replaced the v3 blue / purple / orange gradient with a **Blue → Red → Yellow** signature gradient (`--grad-tri`).
- Added a new SVG `LogoMark` component (`components/LogoMark.jsx`) that renders the tri-colored X. Used in the Navbar and Footer.
- Updated all section accents, hover colors, step nodes, and gradients to rotate through the three brand colors.
- Tightened typography (letter-spacing, line-height) and added new utility classes: `.tri-bar`, `.grid-pattern(-light)`, `.glass`, and additional gradient text classes (`.grad-blue-red`, `.grad-red-yellow`, `.grad-blue-yellow`).

### New content & sections (per `/zoho-integration-services` brief)
- **Hero** — "Make your Zoho stack actually talk to the rest of your business" + 3 stats (100% / 99%+ / 2–4 weeks) + floating system chips (CRM, Shopify, WhatsApp, Salesforce, Google Workspace, Deluge, Razorpay, QuickBooks).
- **WhatWeDo** — "The real problem isn't setup — it's integration" with a **Before vs After** visual (disconnected silos → tri-color connected stack).
- **Services** — 9 integration services (CRM Integration, REST API, Deluge, Third-Party Apps, Zoho Flow, Migration, Creator API, Zoho One, Hire an Expert) — each card has a tri-color hover treatment and accent bar.
- **StackCoverage** *(new component)* — 8 Zoho products properly connected.
- **PopularIntegrations** *(new component)* — the 6 most-requested integration patterns with a **from → to** visual bridge for each.
- **Process** — refactored to the new 5-step methodology (Discovery → Architecture → Build → Test → Launch) on a dark blue gradient with tri-color step nodes.
- **CaseStudies** — three integration-themed case studies with technology stack chips.
- **Testimonials** — "Words from teams who stopped fighting their stack" — colored cards with tri-color hover.
- **Industries** — 12 industries (was 8) with rotating tri-color icon treatment.
- **Resources** — three new integration-focused articles.
- **Consultation** — final CTA with three pillars (free audit, no copy-paste fixes, live in 2–4 weeks) and three start-now options.
- **FAQ** — 10 new questions answering integration-specific concerns.
- **Footer** — refreshed with logo mark and integration-aware service links.

### Routing
- New route: `/zoho-integration-services` (the dedicated landing page).
- Root `/` redirects to `/zoho-integration-services`.
- Old `/zoho-creator-custom-apps` route has been retired in this revision.

### Removed
- `Pricing.jsx` and `WhyHire.jsx` are not part of the new landing page flow and have been removed.

## Project structure

```
zoflowx-v4/
├── app/
│   ├── layout.js                            # Root layout, fonts, metadata
│   ├── page.js                              # Redirects to /zoho-integration-services
│   └── zoho-integration-services/
│       └── page.js                          # New main page
├── components/
│   ├── CaseStudies.jsx
│   ├── Consultation.jsx
│   ├── FAQ.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Industries.jsx
│   ├── LogoMark.jsx                         # NEW — tri-colored SVG X
│   ├── Navbar.jsx
│   ├── PopularIntegrations.jsx              # NEW
│   ├── Process.jsx
│   ├── Resources.jsx
│   ├── ScrollTop.jsx
│   ├── Services.jsx
│   ├── StackCoverage.jsx                    # NEW
│   ├── Testimonials.jsx
│   └── WhatWeDo.jsx
├── styles/
│   └── globals.css                          # Tri-color design tokens + utilities
├── next.config.js
└── package.json
```

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — you'll be redirected to `/zoho-integration-services`.

## Browser support

- Modern Chromium, Firefox, Safari
- Fully responsive (mobile, tablet, desktop)
- All animations are CSS-only (no JS animation deps)
