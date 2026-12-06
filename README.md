# New Horizon App

Mobile web app for The New Horizon Apartments, 4848 Goldfield Drive, San Antonio, TX.

A single static page (`index.html`) with no build step: explore floor plans, search and filter, save favorites, community map, floor plan detail pages, tour and waitlist requests, FAQ messages and resident links. Installable to a phone home screen (`manifest.json`, `sw.js`).

## Settings (top of the script in `index.html`)

- `AVAILABLE`: homes open per plan. All 0 today, so every plan shows "Waitlist open".
- `TOURS`: Matterport model ID per plan. Empty shows a "coming soon" panel.
- `PLANS`: rent, size, home counts, buildings and room layouts. Room layouts are illustrative.
- `ACCESS`: accessibility features the property has confirmed, shown on every plan page. Empty until verified on site.
- `PLACES`: nearby destinations and approximate drive times in the Getting around section.
- `BLD`: building positions on the schematic community map. Not surveyed.

## Not connected yet

Tour and waitlist requests are saved in the visitor's browser only. Nothing is sent to the leasing office until a form backend or CRM is wired into `submitBook()`.

## Run locally

Open `index.html`, or serve the folder: `python3 -m http.server`.
