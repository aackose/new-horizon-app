---
name: add-floor-plan
description: Add or change a floor plan, its photos, its room layout, or the buildings it is in. Use for new plans, measured layouts, new photos or Matterport tour IDs.
---

# Add or change a floor plan

1. **Plan data** in `src/data/plans.ts`: `slug` (URL, never change an existing one without a
   redirect in `next.config.ts`), `letter`, beds, baths, sqft, rent, `summary`, `photos`, `rooms`.
2. **Buildings** in `src/data/site.ts`: `BUILDINGS` maps each building to a plan letter and
   home count, in unit-number order. `POSITIONS` places buildings on the 3D map.
3. **Photos** are paths under `GALLERY_ROOT`, or files in `public/photos/` referenced with a leading `/`
   (export as JPEG, 1600px on the long side). Say so in the caption when a photo is virtually staged. A new image host must be added to
   `images.remotePatterns` and to `img-src` in the CSP, both in `next.config.ts`.
   Write a specific caption. Never show a photo of one plan as another without saying so in
   the caption.
4. **Room layout**: `rooms` are rectangles in feet. Room areas should add up to the plan's
   square footage. Keep the "Illustrative layout" note until a measured plan is used.
5. **Virtual tour**: add the Matterport model ID to `TOURS` in `src/data/site.ts`.

The plan page, sitemap entry, `llms.txt` entry and structured data are generated from this
data. Nothing else needs editing. Finish with the `seo-check` skill and `npm run check`.
