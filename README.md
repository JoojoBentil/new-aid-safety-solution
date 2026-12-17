# NEW AID SAFETY SOLUTION — Official Website

**Tagline:** YOUR SAFETY, OUR PRIORITY

A modern, responsive corporate website for **New Aid Safety Solution**, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Lucide React.

## Pages Included

- `/` — Home (Hero, Services Overview, Why Choose Us, Project Highlights, CTA)
- `/about` — About Us (Company Overview, Mission, Vision, Commitment to Security, Core Services)
- `/services` — Services (Dedicated sections for CCTV Camera Installation, Electric Fence Installation, and Automated Gate Installation)
- `/projects` — Projects & Gallery (Category filtering + interactive Lightbox)
- `/contact` — Contact Us (Validated contact form, clickable `tel:` links, WhatsApp enquiries)
- `/quote` — Request a Quote (Validated quote form with service pre-selection and WhatsApp support)
- `/sitemap.xml` and `/robots.txt` — Dynamic SEO routes

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the development server
- `npm run typecheck` — Run TypeScript type checks
- `npm run lint` — Run ESLint
- `npm run build` — Build for production
- `npm run start` — Start the production server

## Environment Variables & Backend Configuration

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SITE_URL` — Canonical production domain for Open Graph metadata, `sitemap.xml`, and `robots.txt`.
- `ENQUIRY_WEBHOOK_URL` — Optional webhook endpoint (e.g. Formspree, Make, Zapier, or custom API) to forward validated submissions from `/api/contact` and `/api/quote`.
  - **Note:** When `ENQUIRY_WEBHOOK_URL` is not set, the forms never pretend an email was delivered. Instead, they validate the submission and present a one-click **Send on WhatsApp** button pre-filled with the customer's details alongside direct telephone links.

## Pending Business Details to Update

Update `src/lib/constants.ts` once confirmed:
- Physical office address (`BUSINESS.placeholders.address`)
- Official business email address (`BUSINESS.placeholders.email`)
- Business service hours (`BUSINESS.placeholders.hours`)
- Verify WhatsApp number (`233242559556` / `0242559556`)
- Replace illustrative placeholder photography in `public/images/projects/` with verified company project photos.
