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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
