# The New Horizon website

Next.js (App Router) + React + TypeScript site for an apartment community in San Antonio, TX.
Deployed on Vercel from `main`.

## Commands

- `npm run dev` starts the dev server
- `npm run check` runs lint, typecheck and tests. Run it before every push.
- `npm run build` builds for production

## Layout

- `src/app/` routes. Pages are server components; interactivity lives in small client components.
- `src/components/` UI. `map/scene.ts` is the three.js model (pinned to three 0.128).
- `src/data/` content and seed data. Change copy, plans, charges and photos here.
- `src/lib/` domain logic (units, matching, filters, validation) with tests beside it.
- `docs/api.md` contracts for the availability backend and the visit webhook.

## Rules

- All availability reaches components through `getAvailability()` / `useAvailability()`.
  Do not fetch the backend from a component.
- Never put resident or financial data in the repo or in any public response.
- Every public page sets metadata with `pageMeta()` and is listed in `sitemap.ts`.
- Do not state a feature, price or accessibility claim the property has not confirmed.
  Placeholders are labelled as such (illustrative layouts, "coming soon" tours and logins).
- Styles are plain CSS in `src/app/globals.css` using the custom properties at the top.
- Third-party embeds go through `ConsentEmbed`. Nothing optional loads before the visitor allows it.
- UI changes must keep WCAG 2.2 AA: see the `a11y-check` skill.
- Follow the skills in `.claude/skills/` for common tasks.
