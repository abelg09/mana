# MetaWare - Premium IT & Digital Marketing Website

## Overview
MetaWare is a premium, luxury website for IT and Digital Marketing services with sophisticated Framer Motion animations. Uses a strict 4-color palette: black (#070707), white (#FFFFFF), dark blue (#0A2540), teal (#2F8F9D). Optimized for UAE/GCC SEO targeting.

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui
- **Routing**: Wouter
- **State Management**: TanStack React Query
- **SEO**: react-helmet-async for per-page meta tags

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── theme-provider.tsx    # Dark/light mode
│   │   └── theme-toggle.tsx      # Theme toggle button
│   ├── pages/
│   │   ├── home-v2.tsx           # Main landing page (lazy loaded)
│   │   ├── about.tsx             # About Us page (lazy loaded)
│   │   ├── services.tsx          # Services page (lazy loaded)
│   │   ├── work.tsx              # Work/Portfolio page (lazy loaded)
│   │   ├── contact.tsx           # Contact/Let's Talk page (lazy loaded)
│   │   └── not-found.tsx         # 404 page (lazy loaded)
│   ├── App.tsx                   # HelmetProvider + lazy routes + Suspense
│   └── index.css                 # Custom color scheme
├── public/
│   ├── sitemap.xml               # All 5 page URLs with lastmod dates
│   ├── robots.txt                # Allow all crawlers, points to sitemap
│   └── videos/                   # Project showcase videos
├── index.html                    # JSON-LD structured data, OG tags, meta tags, hreflang
server/
├── routes.ts                     # API routes (contact form, newsletter)
└── storage.ts                    # Database storage
shared/
└── schema.ts                     # Drizzle schemas + Zod validation
```

## Design System

### Colors (strict 4-color palette)
- **Black**: #070707
- **White**: #FFFFFF
- **Dark Blue**: #0A2540
- **Teal**: #2F8F9D

## Pages
1. **Home** - Hero with "Serving Brands Across Dubai, UAE & The Gulf", tagline, about stack, services, case studies, process, testimonials carousel, team, clients, CTA
2. **About** - Company story (Mumbai + Dubai), team profiles with LinkedIn links, 7+ years badge
3. **Services** - Marketing & tech services with GCC context, GulfSection ("Why Businesses in UAE Choose MetaWare"), FAQ schema
4. **Work** - 10 real case studies with client logos (HDFC, Zookeeper, YES Bank, etc.), alternating layout
5. **Contact** - Full contact form, Mumbai + Dubai office details, social links, world map

## SEO Implementation (GCC/UAE Optimized)

### Geo-Targeting
- **hreflang tags**: en-ae, en-in, en-qa, en-sa, en (default) — in index.html AND per-page Helmet
- **geo.region**: AE-DU + geo.placename: Dubai on all pages
- **OG locale**: en_AE (primary), en_US and en_IN as alternates
- **Target keywords**: "digital marketing agency Dubai", "IT solutions UAE", "web development Dubai"

### Structured Data
- **Organization**: Mumbai + Dubai addresses, 7 GCC countries in areaServed
- **ProfessionalService**: Dubai-focused with GCC service catalog
- **FAQPage**: On services page with 3 GCC-relevant questions
- **BreadcrumbList**: On all 5 pages for rich SERP snippets
- **LocalBusiness**: On contact page for Dubai location

### On-Page SEO
- **Per-page meta tags**: Unique title with "Dubai"/"UAE", description, canonical URL, OG tags
- **GCC content injection**: Natural keyword mentions in H1s, H2s, body text on every page
- **Sitemap**: client/public/sitemap.xml with lastmod dates and priority ranking
- **Robots.txt**: client/public/robots.txt allowing all crawlers
- **Code splitting**: All pages lazy-loaded via React.lazy + Suspense
- **Image optimization**: loading="lazy" on all below-the-fold images, descriptive alt text
- **Video optimization**: preload="metadata" on hero videos, preload="none" on gallery videos
- **Semantic HTML**: <header>, <main>, <footer>, <nav> with aria-labels on all pages
- **Font preloading**: Google Fonts with display=swap + preload hint
- **Canonical domain**: https://metawareai.io

## User Preferences
- Premium, luxury aesthetic
- Sophisticated Framer Motion animations
- Digital Marketing as primary focus
- 4-color palette strictly enforced
- Mobile-responsive across all pages
- UAE/GCC market targeting for SEO
