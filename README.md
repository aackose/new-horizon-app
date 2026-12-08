# New Horizon App

Mobile web app for The New Horizon Apartments, 4848 Goldfield Drive, San Antonio, TX.

A single static page (`index.html`) with no build step. Tabs: Home (live availability counts, floor plans, community photos), Map (3D community model with filters and a list view), Saved, Visits and Help. Installable to a phone home screen (`manifest.json`, `sw.js`).

The 3D model loads three.js r128 and OrbitControls from a CDN the first time the Map tab opens. If they fail to load, the map falls back to the list.

## Settings (top of the script in `index.html`)

- `OPEN`: the homes that are ready now (`A`) or opening soon (`S`), with expected date and source. Every other unit shows as not available. Update this as availability changes.
- `BLDG`: buildings in unit-number order with plan letter and home count.
- `POS`: building positions and orientation for the 3D model. Schematic.
- `CHARGES`: flat monthly charges added to list rent for the all-in cost.
- `PLANS`: rent, size, gallery photos and room layouts. Room layouts are illustrative.
- `TOURS`: Matterport model ID per plan. Empty shows a "coming soon" panel.
- `ACCESS`: accessibility features the property has confirmed. Empty until verified on site.

Floors are assumed: the lower half of each building's unit numbers is Floor 1, the upper half Floor 2.

## Not connected yet

Visit and waitlist requests are saved in the visitor's browser only. Nothing is sent to the leasing office until a form backend or CRM is wired into `submitBook()`.

## Run locally

Serve the folder: `python3 -m http.server`.
