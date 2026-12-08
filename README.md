# The New Horizon

Website for The New Horizon Apartments, 4848 Goldfield Drive, San Antonio, TX.

Built with Next.js (App Router), React and TypeScript. Deployed on Vercel.

## What is in it

| Route | Purpose |
| --- | --- |
| `/` | Home, with live availability counts |
| `/floor-plans`, `/floor-plans/[slug]` | The four plans, with photos, layout, cost and open homes |
| `/availability` | Every open home, filterable by move-in date, bedrooms and floor |
| `/map` | 3D community model (three.js) with the same filters |
| `/find-my-match` | Ranks open homes by timing, bedrooms, budget and preferences |
| `/amenities`, `/neighborhood`, `/gallery`, `/faq` | Community information |
| `/visit` | Visit and waitlist requests |
| `/help`, `/pets`, `/brochure`, `/refer` | Contact and help hub, pet policy, printable e-brochure, refer a friend |
| `/privacy`, `/cookies`, `/accessibility`, `/disclaimer`, `/fair-housing` | Policies and notices |
| `/saved` | Plans saved on the device |
| `/login`, `/login/resident`, `/login/management` | Sign-in placeholders |
| `/api/availability`, `/api/visits` | Availability feed and visit intake |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest` | Search and AI-assistant metadata |

## Getting started

```bash
nvm use            # Node 22
npm install        # commit the package-lock.json this creates
cp .env.example .env.local
npm run dev
```

`npm run check` runs lint, typecheck and tests.

## Data

The site runs on seed data until a backend is connected. See [docs/api.md](docs/api.md) for the
contracts and the environment variables. Content lives in `src/data/`.

## Not connected yet

- **Availability** is seed data from 8 December 2026 until `AVAILABILITY_API_URL` is set.
- **Visit and waitlist requests** stay on the visitor's device until `VISITS_WEBHOOK_URL` is set.
  The page says so and asks the visitor to call.
- **Resident and property management logins** are placeholders.
- **Virtual tours** show "coming soon" until Matterport IDs are added to `TOURS`.
- **Room layouts and the 3D site layout** are illustrative.

## Privacy and accessibility

- A consent banner asks before any third-party content (Google Maps, Matterport) loads. The choice lives in `src/lib/consent.ts`; wrap any new third-party embed in `ConsentEmbed`.
- The site sets no cookies and has no analytics. Adding either means a new consent category, a Cookie Policy entry and a CSP change.
- The policy pages are a starting point written from how the site works. **Have counsel review them** before relying on them, and fill in the legal entity, a privacy contact email and retention periods.
- The site targets WCAG 2.2 Level AA. Follow the `a11y-check` skill for every UI change.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
