# Baltic Bikepacking

Static site presenting four bikepacking routes across Lithuania, Latvia, and Estonia for an August group trip — flat terrain, mixed surfaces, no carried camping gear.

Live: https://tseoeo.github.io/baltics-bikepack/

## What's here

- `index.html` — single-page shell
- `css/styles.css` — warm outdoorsy palette (cream paper, forest green, terracotta accent)
- `js/data.js` — all route data inline (waypoints, day-by-day, logistics, transport-segment classifications)
- `js/app.js` — tab logic + Leaflet rendering
- `routes.json` — pre-fetched OSRM bike geometries cached as static JSON (built once, served forever)
- `build/fetch-routes.mjs` — Node script that calls public OSRM and rebuilds `routes.json`
- `.nojekyll` — disables Jekyll on GitHub Pages

## Routes

- **A — Klaipėda → Riga Coastal** · 7 riding days + Day 0 Curonian Spit · ~490 km · LT → LV
- **B1 — Saaremaa + Muhu Loop** · 5 riding days + rest day · ~280 km · EE
- **B2 — Saaremaa + Hiiumaa Island Chain** · 7 riding days · ~350 km · EE
- **C — Three-Country Sampler (Train-Assisted)** · 7 days · ~250–300 km cycling · LT → LV → EE

## Stack

Vanilla HTML/CSS/JS. Maps from [Leaflet](https://leafletjs.com/) 1.9.4 with [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles. Fonts: Fraunces + Inter (Google Fonts).

No build step, no backend, no tracking.

## Local preview

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Rebuild route geometries

`routes.json` is committed to the repo so the live site never hits OSRM at runtime.
Re-run only when you change waypoints in `data.js`:

```sh
node build/fetch-routes.mjs
# polls public OSRM at router.project-osrm.org
# ~30 seconds (250 ms throttle, ~70 cycle segments)
```

The script reads `js/data.js` + the `TRANSPORT_SEGMENTS` map, calls
`/route/v1/cycling/...?overview=full&geometries=geojson` for every cycle
segment, and writes the merged result. Transport segments (train/bus/ferry)
are stored as straight 2-point lines so the renderer draws them dashed.
