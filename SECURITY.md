# Security

## Reporting

Email the property manager's IT contact, or open a private security advisory on this repository.
Please do not open a public issue for a vulnerability.

## What is in place

- **Headers** (`next.config.ts`): Content-Security-Policy, HSTS, `X-Content-Type-Options`,
  `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`.
- **CSP** allows scripts and styles from this origin only, images from this origin and the
  photo host, and frames from Google Maps and Matterport only.
- **Server-side secrets**: backend URLs and tokens are read only on the server and never sent
  to the browser. Nothing secret uses the `NEXT_PUBLIC_` prefix.
- **Input validation**: `/api/visits` checks origin, content type and size, validates every
  field and strips control characters before forwarding. A honeypot field filters basic bots.
- **Backend data is validated** before use, and only renter-facing fields are kept.
- **Consent before third parties**: Google Maps and Matterport frames load only after the visitor allows them. Photos are proxied through the site, and fonts are self-hosted, so no other third party sees a visit.
- **No resident data** is stored in the repo or in the browser beyond what a visitor types
  into their own visit request.
- **Dependencies** are watched by Dependabot, and CI runs `npm audit` on production dependencies.

## Known limits

- `script-src` includes `'unsafe-inline'` because Next.js injects inline scripts into
  statically rendered pages. Removing it needs per-request nonces, which would make every page
  render dynamically. Revisit when authentication is added.
- `/api/visits` has no rate limit of its own. Before connecting it to a CRM, add Vercel
  Firewall rate limiting for that path, or a challenge such as Turnstile.
- The login pages are placeholders. No authentication exists yet. When it is added, use
  an established provider, HTTP-only secure cookies and server-side authorization checks on
  every management route.
