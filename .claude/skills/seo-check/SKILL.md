---
name: seo-check
description: Check a new or changed page for search and AI-assistant readiness. Use before merging any change that adds a route or changes page content, titles or structured data.
---

# SEO and AI-readiness check

For every public page:

- [ ] `export const metadata = pageMeta({ title, description, path })` from `src/lib/seo.ts`.
      Title under 60 characters before the site suffix; description 120 to 160 characters,
      naming the place ("San Antonio, TX") where it reads naturally.
- [ ] Exactly one `<h1>`, and headings in order.
- [ ] The content a visitor needs is in the server-rendered HTML. Client components that read
      the URL sit inside `<Suspense>` with a meaningful fallback.
- [ ] Images use `GalleryImage` with real alt text. The largest above-the-fold image has `priority`.
- [ ] Listed in `src/app/sitemap.ts`, and in `NAV` or the footer if people should find it.
- [ ] Breadcrumb structured data via `breadcrumbs()`. Add a specific schema type only when it
      matches visible content (FAQPage on `/faq`, FloorPlan on plan pages).
- [ ] If it holds facts an assistant should be able to quote, add them to `src/app/llms.txt/route.ts`.

Private or per-device pages (`/login`, `/saved`) pass `index: false` and are listed in
`PRIVATE` in `src/app/robots.ts`.

Never publish structured data, prices or availability that the page itself does not show.

Verify on the preview deployment: view source for the title, canonical and JSON-LD; open
`/sitemap.xml`, `/robots.txt` and `/llms.txt`.
