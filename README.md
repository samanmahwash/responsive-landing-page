# Nexora — SaaS Landing Page

A premium, dark-themed, glassmorphic SaaS landing page built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    Navbar.jsx          Responsive navbar with scroll transition + mobile menu
    Hero.jsx            Hero section with animated blobs, particles, dashboard mockup
    TrustedCompanies.jsx  Logo marquee, grayscale -> color on hover
    Services.jsx        6 glass service cards
    WhyChooseUs.jsx      Two-column feature list with animated checkmarks
    Pricing.jsx          3-tier pricing cards, featured plan gradient border
    Testimonials.jsx     3 testimonial cards with ratings
    FAQ.jsx              Accordion FAQ
    CTA.jsx               Closing call-to-action
    Footer.jsx            Footer + newsletter + back-to-top button
    Reveal.jsx            Shared scroll-reveal animation wrapper
    Logo.jsx              Brand mark used in navbar & footer
  App.jsx
  main.jsx
  index.css
```

## Design tokens

| Token | Value |
|---|---|
| Background | `#0F172A` |
| Primary | `#6366F1` |
| Secondary | `#22D3EE` |
| Font (display) | Poppins |
| Font (body) | Inter |

Fully responsive from 320px mobile up to large desktop, with reduced-motion support and semantic, accessible markup.
