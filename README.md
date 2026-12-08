# Fire Guard — Professional Fire Safety Service Website

Marketing, hardware showcase, and WhatsApp consultation platform for **Fire Guard**, built with React, TypeScript, Tailwind CSS v4, and Framer Motion (`motion/react`).

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set your live WhatsApp number and contact phone:
   ```env
   VITE_WHATSAPP_NUMBER="15550148920"
   VITE_CONTACT_PHONE="+1 (555) 014-8920"
   VITE_SITE_URL="https://your-domain.com"
   ```
   - `VITE_WHATSAPP_NUMBER`: Digits only with country code (no `+` or spaces). Every "Book Consultation" and "Enquire on WhatsApp" form submits to `https://wa.me/<VITE_WHATSAPP_NUMBER>?text=...`.
   - `VITE_CONTACT_PHONE`: Formatted display phone number shown in the CTA band, footer, mobile drawer, and Contact page.
   - `VITE_SITE_URL`: Production canonical base URL used for SEO metadata fallback.
3. Run the development server (port `3000`):
   ```bash
   npm run dev
   ```
4. Build and type-check for production:
   ```bash
   npm run lint
   npm run build
   ```

## Editing Content (`/content/*.ts`)

All copy, products, services, projects, team profiles, FAQs, and blog articles live in typed data modules so content can be updated without editing UI components:

- `/content/site.ts` — Brand config, navigation, home stats, systems covered, consultation steps, why Fire Guard points, testimonials.
- `/content/services.ts` — 5 core fire safety services, detailed checklists, and Annual Maintenance Contract (AMC) tiers.
- `/content/products.ts` — Equipment catalog, technical specification tables, and certifications.
- `/content/projects.ts` — Commercial, Residential, and Industrial commissioning projects.
- `/content/blogs.ts` — Technical briefings and field compliance articles.
- `/content/about.ts` — Company story, mission values, team profiles, certifications, and timeline.
- `/content/faq.ts` — Service and consultation FAQs.

> **Placeholder markers**: Sample testimonials, team names, street address, emergency response SLAs, and benchmark counts are clearly labeled `[Placeholder]` in `/content/*.ts`. Replace them with verified company figures prior to launch.

## Replacing Photography Placeholders

Every image slot references a clear local path under `public/images/...` (for example `/images/projects/sprinkler-warehouse-01.jpg` and `/images/products/abc-dry-powder-6kg.jpg`).

- While those `.jpg` files are absent, `SiteImage` renders an architectural CAD-style vector plate matched to each product or facility so there are zero broken images.
- When ready, drop matching `.jpg` files into `public/images/...` (preserving filenames) and they will automatically load across all pages.

## Pages & Routes

- `/` — Home (9 sections)
- `/about` — Company story, values, team, certifications, timeline, process, CTA
- `/services` & `/services/:slug` — Filterable services, new vs. retrofit breakdown, AMC tiers, inspection checklist, FAQ, and dynamic service detail pages
- `/products` & `/products/:slug` — Filterable equipment catalog, search, spec tables, and dynamic product detail pages
- `/blogs` & `/blogs/:slug` — Featured briefing, category filter, newsletter form, and dynamic article pages
- `/contact` — Embedded WhatsApp consultation form, contact desk, office hours, map placeholder, and FAQ
- `*` — Custom 404 page
- `/sitemap.xml` & `/robots.txt` — Search engine crawl directives
