---
name: update-availability
description: Update which homes are open, rents, or flat monthly charges while the site still runs on seed data. Use when the user gives new availability, a rent change, or a rent roll.
---

# Update availability, rent or charges by hand

Only needed while `AVAILABILITY_API_URL` is unset. Once the backend is connected, availability
comes from it and the seed file is just the fallback.

- **Open homes**: edit `open` in `src/data/availability.seed.ts` and bump `updatedAt`.
  List only homes that are `available` or `soon`. Everything else is treated as not available.
- **Rent**: `rent` on the plan in `src/data/plans.ts`.
- **Flat monthly charges**: `CHARGES` in `src/data/site.ts`. The all-in figure everywhere is
  derived from it. Also update the "What does it cost each month?" answer in
  `src/data/content.ts`, which states the amounts in words.

Rules:

- Never commit resident names, phone numbers, balances or lease details. If the user shares a
  rent roll, extract unit number, status and expected date only.
- Update the expectations in `src/lib/units.test.ts` if counts change, then run `npm run check`.
- Floors are assumed (lower half of each building's unit numbers is Floor 1). If the user
  confirms real floors, add a `floor` field to the data rather than changing the rule silently.
