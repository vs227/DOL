# System Architecture — International Indian Spice Export Platform

## 1. Overview & Independence
This platform is an independent, B2B-only corporate web application and procurement portal for an Indian merchant exporter of spices, with flagship positioning around Indian turmeric (whole & ground, including 4% and 4.5%+ target curcumin grades) and initial commercial focus on the United States market.

- **No TradeOS / External CRM Coupling**: The application operates with its own PostgreSQL database, API layer, and independent administration panel.
- **No Retail E-Commerce**: No shopping carts, checkout flows, or consumer pricing. All commercial engagement routes through specification-driven Requests for Quotation (RFQ), Sample Requests, and direct B2B inquiries.
- **Configurable Brand System**: Company name, logo mark, tagline, legal entity details, registered office, contact emails, phone numbers, and social/trade links are centralized in `src/config/brand.ts` (and overridable via the Admin Panel's `BrandSettings` table in Phase 4/5).

## 2. Technology Stack
- **Framework**: Next.js 16.5 (App Router, React 19, TypeScript)
- **Styling**: Tailwind CSS v4 with custom CSS design tokens (`#142D25` Deep Forest Green, `#B99A60` Champagne Gold, `#F5F1E8` Warm Ivory, `#202320` Charcoal, `#C38B23` Turmeric Accent)
- **Typography**: `Cormorant Garamond` (editorial display serif) + `Manrope` (modern sans-serif) + `JetBrains Mono` (technical specifications & HS codes) via `next/font/google`
- **Motion & Scroll**: Framer Motion (`framer-motion`), GSAP ScrollTrigger (`gsap`), Lenis smooth scroll (`lenis`) with `prefers-reduced-motion` support
- **UI Primitives**: Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-tabs`, `@radix-ui/react-accordion`)
- **Validation & Forms**: React Hook Form + Zod (shared client/server schemas)
- **Database & ORM (Phase 4)**: PostgreSQL + Prisma ORM
- **Geographical Visualization**: Custom high-precision SVG India Spice-Origin Map + Interactive Global Trade Visualization (with static/low-power fallback)

## 3. Directory Structure
```text
d:\VSI\
├── docs/                      # Architecture, DB schema, roadmap, deployment docs
├── public/
│   └── images/                # Bespoke macro & editorial spice photography
├── src/
│   ├── app/                   # Next.js App Router pages & API routes
│   ├── components/
│   │   ├── layout/            # Announcement bar, header/mega-menu, footer
│   │   ├── home/              # 14 bespoke homepage sections
│   │   ├── catalog/           # Product grid, filters, comparison, detail views
│   │   ├── maps/              # India origin map & international trade map
│   │   ├── rfq/               # Multi-step B2B RFQ & sample request flows
│   │   ├── admin/             # Protected administration panel components
│   │   └── ui/                # Bespoke editorial primitives (buttons, reveals, etc.)
│   ├── config/
│   │   ├── brand.ts           # Centralized configurable brand & company identity
│   │   └── navigation.ts      # Navigation & mega-menu structure
│   ├── data/                  # Structured seed/domain data (spices, origins, FAQs)
│   └── lib/                   # Utilities, animation helpers, validation, DB client
```

## 4. Commercial & Regulatory Accuracy Guardrails
- No fabricated years of experience, customer counts, export volumes, testimonials, or completed shipments.
- No claims of owning manufacturing facilities (clearly positioned as an order-based merchant exporter working through qualified processing partners).
- No claims of FDA approval or unverified certifications; US import readiness (FDA FSVP awareness, USFDA prior notice, ASTA cleanliness, SGS/Eurofins third-party lab testing) is explained accurately.
- All product specifications (e.g., Curcumin 4.0% / 4.5%+, ASTA colour, SHU, piperine, moisture) are explicitly qualified as target specifications subject to confirmed supplier availability, buyer requirements, and batch-specific COA verification.
