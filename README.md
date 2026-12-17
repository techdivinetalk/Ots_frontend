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

- Each page has its own title, description, canonical URL, Open Graph image and Twitter card metadata. The canonical domain defaults to `https://otscommunications.com`; set `NEXT_PUBLIC_SITE_URL` to the production canonical origin in the Cloudflare build environment if it differs.
- Organization, website and homepage entities are emitted as JSON-LD. Content pages include WebPage and breadcrumb data; activation pages include Service data, and insight articles include Article data.
- FAQs are visible page content and are also represented in FAQPage JSON-LD. Structured data follows the visible page content; rich-result display is controlled by search engines and is not guaranteed.
- `app/sitemap.ts` lists indexable pages only; draft city pages and the legacy Elementor page use `noindex` and are excluded. `app/robots.ts` allows crawling and publishes the sitemap.
- Generative search visibility uses the same foundations: accessible, useful, accurate content, clear page structure and crawlable links. No special GEO/AEO file or markup guarantees inclusion.
- Cloudflare Pages reads `public/_redirects` from the exported `out/` directory to permanently redirect legacy `/about-us/`, `/contact-us/` and `/home/` URLs to their canonical pages.

## Before production

- Deploy the `out/` directory to Cloudflare Pages so its `_redirects` file is included.

- Confirm whether OTS serves Pune, Delhi NCR and Bengaluru; remove `noindex` only after approval.
- Supply the first three case-study briefs, locations, approved images/video, results and client permissions.
- Confirm OTS phone, WhatsApp, postal address/map details and official social profile URLs before adding them to the website or structured data.
- The enquiry form currently opens a prefilled email draft; connect an approved form service if server-side submissions are required.
- Review the privacy policy and terms before adding analytics or other tracking.
