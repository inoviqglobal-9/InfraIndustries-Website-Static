# Construction & Infrastructure Company Website

A modern, cinematic, fully responsive frontend-only construction and infrastructure website built with React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Swiper, React Hook Form, Lucide Icons, and React Helmet Async.

> **Important:** This project currently uses placeholder company details (`Your Construction Company`) and **illustrative demo photographs**. Replace all placeholder text and images with verified client information before publishing to production.

---

## Technology Stack

- **React 18** + **Vite 6** (JavaScript JSX)
- **Tailwind CSS 3** (custom navy, slate, white & safety-orange design system)
- **Framer Motion** (page transitions, staggered reveals, filters, modals, reduced-motion support)
- **GSAP + ScrollTrigger** (subtle hero/about parallax and animated working process timeline)
- **React Router DOM 7** (client-side routing across all 12 routes)
- **Swiper.js** (cinematic 3-slide hero slider with crossfade, swipe, autoplay & pause/play)
- **React Hook Form** (validated WhatsApp enquiry form)
- **React Helmet Async** (per-page SEO titles, meta tags, Open Graph & JSON-LD structured data)
- **Lucide React** (clean industrial UI iconography)

No backend, database, Express server, authentication, or paid APIs are required.

---

## Getting Started

### Prerequisites

- Node.js 18+ (tested with Node v24)
- npm 9+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Or expose on local network:

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

### Production Build & Preview

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 4173
```

The production build outputs static files to the `dist/` directory.

---

## Folder Structure

```text
public/
  images/
    logo/company-logo.png
    hero/hero-01.webp .. hero-03.webp
    about/about-main.webp, about-banner.webp, about-safety.webp
    services/
      bridges/01.webp .. 12.webp
      tunnels/01.webp .. 12.webp
      buildings/01.webp .. 12.webp
      dams/01.webp .. 12.webp
      roads-highways/01.webp .. 12.webp
    fallback/placeholder.webp
  favicon.svg
  robots.txt
  sitemap.xml
  _redirects
src/
  components/
    common/       # SEO, AnimatedSection, ImageWithFallback, ImageLightbox, WhatsAppButton, ScrollToTop, Preloader, BrandLogo
    layout/       # Navbar, Footer, PageBanner
    home/         # HeroSlider, AboutPreview, ServicesPreview, WhyChooseUs, Statistics, FeaturedProjects, WorkingProcess, IndustriesSection, CTASection
    services/     # ServiceCard, ServiceSection, ServiceGallery
    contact/      # ContactForm, ContactInformation
  config/
    company.js    # Single centralized source for company info, contacts, map, socials, stats & hero slides
  data/
    services.js   # 5 services × 12 gallery image entries = 60 unique photographs
    projects.js   # Illustrative portfolio showcase entries
  pages/
    Home.jsx, About.jsx, Services.jsx, ServiceDetails.jsx, Projects.jsx, Contact.jsx, PrivacyPolicy.jsx, NotFound.jsx
  utils/
    whatsapp.js   # URL-encoded WhatsApp enquiry message generator
  App.jsx
  main.jsx
  index.css
```

---

## Company Configuration

Update all company details from a single file:

`src/config/company.js`

- `name`, `tagline`, `description`
- `phone`, `email`, `address`, `businessHours`
- `whatsappNumber` (international format with country code, e.g. `"+919876543210"`)
- `googleMapsEmbedUrl` (leave empty to hide map until a valid embed URL is provided)
- `websiteUrl` (used for canonical URLs, Open Graph tags, and JSON-LD schema)
- `socialLinks` (empty links are hidden automatically)
- `showStatistics` & `statistics` (remains hidden until `showStatistics: true` with verified figures)

---

## WhatsApp Enquiry Configuration

This website never stores personal details and never auto-sends WhatsApp messages. When a visitor submits the Contact form:

1. Inputs are validated client-side using React Hook Form.
2. A formatted message is encoded with `encodeURIComponent()`.
3. If `companyConfig.whatsappNumber` is configured, WhatsApp opens in a new tab with the message pre-filled so the visitor can manually press **Send**.
4. If `companyConfig.whatsappNumber` is empty, the website displays a clear configuration notice alongside a preview and copy button instead of redirecting to an unrelated number.

---

## Replacing Images

All images live locally inside `public/images/`. To replace any photo without editing React code, overwrite the matching file using the same filename and WebP format (recommended `1600×900` for hero slides and `1200×800` for service galleries).

See [IMAGE_CREDITS.md](./IMAGE_CREDITS.md) for sources and licensing of the bundled demo assets.

---

## Updating SEO Files Before Launch

1. Update `websiteUrl` in `src/config/company.js`.
2. Replace `https://example.com` in `public/robots.txt` and `public/sitemap.xml` with your verified production domain.
3. Verify `companyConfig.name`, `phone`, `email`, and `address` so Organization JSON-LD schema outputs accurate business details.

---

## Static Deployment (SPA Routing)

### Netlify
`public/_redirects` is already included with:
```text
/* /index.html 200
```

### Vercel
Create `vercel.json` at the project root:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Hostinger / Apache
Create `public/.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
