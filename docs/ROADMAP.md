# Implementation Roadmap & Persistent Checklist

## Phase 0: Foundation & Architecture
- [x] Workspace inspection & Next.js 16 + TypeScript + Tailwind v4 initialization
- [x] Architecture & technology stack documentation (`docs/ARCHITECTURE.md`)
- [x] Database schema design (`docs/DATABASE_SCHEMA.md`)
- [x] Phased implementation roadmap (`docs/ROADMAP.md`)

## Phase 1: Visual Identity, Design System & Flagship Homepage
- [x] Configurable brand system (`src/config/brand.ts`) & navigation (`src/config/navigation.ts`)
- [x] Typography (`Cormorant Garamond`, `Manrope`, `JetBrains Mono`) & color tokens
- [x] Bespoke macro spice photography assets (`public/images/`)
- [x] Announcement bar, transparent-to-solid header with image-rich product mega-menu, corporate footer
- [x] 14-section editorial homepage with GSAP ScrollTrigger, Framer Motion, Lenis
- [x] Interactive India spice-origin map & global trade visualization (with static fallback)
- [x] Browser visual verification across 1440px, 1920px, 768px, 390px

## Phase 2: Product Catalogue & Flagship Turmeric Experience
- [ ] Complete 18+ spice catalogue data & extensible schema
- [ ] All Products page with search, category filters, form filters, side-by-side comparison
- [ ] Product Categories & Individual SEO-friendly Product Detail pages (`/products/[slug]`)
- [ ] Dedicated Flagship Turmeric page (`/turmeric`)

## Phase 3: Corporate Pages, Quality Centre & Interactive Storytelling
- [ ] About Us, Sourcing & Origins, Global Trade & Logistics
- [ ] Quality & Food Safety Centre (`/quality`)
- [ ] Industries Served, Packaging & Customization
- [ ] Resources, FAQs, Contact, Privacy Policy, Terms & Conditions

## Phase 4: Backend, PostgreSQL, Prisma, RFQ & Sample Workflows
- [ ] Prisma schema, migrations, and database seed
- [ ] Multi-step B2B RFQ (`/rfq`) with multi-product selection, idempotency, email notifications
- [ ] Sample Request (`/sample-request`) & Contact (`/contact`) APIs

## Phase 5: Independent Administration Panel
- [ ] Secure Admin Auth & RBAC (`/admin`)
- [ ] Product, Category, Specification, Document, Content, Brand & SEO management
- [ ] RFQ, Sample Request & Contact Enquiry management + Audit logs

## Phase 6: Security, Accessibility, SEO & Performance Verification
- [ ] Dynamic metadata, JSON-LD (Organization, Product), XML sitemap, robots.txt
- [ ] Lighthouse / Core Web Vitals, keyboard navigation, contrast & responsive audit

## Phase 7: Production Deployment Documentation
- [ ] Environment variables, PostgreSQL setup, build & deployment guide
