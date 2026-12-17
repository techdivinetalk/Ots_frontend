# OTS Communications website

Static, mobile-first Next.js website for OTS Communications. The visual system follows the live site's cream and navy palette, blue display type and editorial grid layouts.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` and `npm run lint` before deployment.

## Page content

Each route has its own page file under `app/`. Shared page layouts are rendered by `components/content-page.tsx`.

The Pune, Delhi NCR and Bengaluru city pages are built as drafts with `noindex` because the proposal says to confirm those service areas first. The existing `/elementor-page-74/` URL is retained but excluded from indexing until its final content is confirmed. Individual industry pages should only be added for the top two sectors after enquiry data is available.

## SEO / GEO / AEO foundation

- Each content page has a title, description, canonical URL and Open Graph metadata.
- Organization and website JSON-LD are emitted site-wide; BTL pages include Service schema and visible FAQ answers with FAQPage schema.
- Article pages include Article schema. `app/sitemap.ts` excludes pages marked `indexable: false`; `app/robots.ts` publishes the sitemap.
- Cloudflare Pages reads `public/_redirects` from the exported `out/` directory to permanently redirect legacy `/about-us/`, `/contact-us/` and `/home/` URLs to their canonical pages.

## Before production

- Deploy the `out/` directory to Cloudflare Pages so its `_redirects` file is included.

- Confirm whether OTS serves Pune, Delhi NCR and Bengaluru; remove `noindex` only after approval.
- Supply the first three case-study briefs, locations, approved images/video, results and client permissions.
- Confirm OTS phone, WhatsApp, postal address/map details and official social profile URLs before adding them to the website or structured data.
- The enquiry form currently opens a prefilled email draft; connect an approved form service if server-side submissions are required.
- Review the privacy policy and terms before adding analytics or other tracking.
