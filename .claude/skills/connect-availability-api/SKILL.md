---
name: connect-availability-api
description: Wire the site to the live availability backend or the visit-request webhook. Use when the user provides an API URL, a dataset, or asks to plug in real-time data.
---

# Connect the availability backend

Read `docs/api.md` first. It is the contract.

1. **Compare the backend's response to the contract.** If the shape differs, adapt it in
   `parseAvailability` (`src/lib/availability.ts`), not in components. Components only ever
   see `Availability` and `Unit` from `src/lib/types.ts`.
2. **Never pass through private fields.** `/api/availability` re-serves the data publicly.
   Keep only unit number, status, expected date and source. Drop resident names, balances,
   make-ready or collections data in the parser.
3. **Set environment variables in Vercel**, not in the repo: `AVAILABILITY_API_URL`,
   `AVAILABILITY_API_TOKEN`. Add new variables to `.env.example` with a comment.
4. **Keep the fallback.** `getAvailability()` must return the seed data when the backend is
   down, slow or malformed. Do not let a backend error break a page.
5. **Add a test** in `src/lib/units.test.ts` using a real sample of the backend's response.
6. **Verify**: `npm run check`, then on the preview deployment open `/api/availability` and
   confirm `"source": "api"`, and check `/availability` and `/map` show the same counts.

For faster updates than the one-minute poll, lower `REFRESH_MS` in
`src/lib/useAvailability.ts` and the `revalidate` in `src/app/api/availability/route.ts`
together, or add on-demand revalidation with `revalidatePath` from a backend webhook.

## Visit requests

Set `VISITS_WEBHOOK_URL` (and optionally `VISITS_WEBHOOK_TOKEN`). The route forwards the
validated request and reports `delivered: true` on any 2xx. If the CRM needs a different
shape, map it in `src/app/api/visits/route.ts` after `parseVisitRequest`.
