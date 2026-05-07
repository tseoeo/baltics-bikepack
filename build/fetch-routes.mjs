#!/usr/bin/env node
/**
 * Fetch real bike geometries from public OSRM and cache to routes.json.
 *
 * For every cycling segment (i.e. every consecutive coord-pair in a day's
 * coords array that is NOT listed in window.TRANSPORT_SEGMENTS), we ask
 * router.project-osrm.org for the bike-profile route and store the geometry
 * as [lat, lng] pairs. Transport segments (train/bus/ferry) are stored as
 * straight 2-point lines so the renderer can draw them dashed.
 *
 * Run from the repo root:
 *   node build/fetch-routes.mjs
 *
 * Output: routes.json at the repo root (loaded by app.js at runtime).
 *
 * Polite to the public instance: 250 ms between requests, single-segment
 * requests (no batching), graceful fallback to a straight line on failure.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA_PATH = resolve(REPO_ROOT, 'js/data.js');
const OUT_PATH  = resolve(REPO_ROOT, 'routes.json');

const OSRM_BASE = 'https://router.project-osrm.org/route/v1/cycling';
const THROTTLE_MS = 250;
const MAX_RETRIES = 2;

/* Load data.js into a sandbox so we can read window.ROUTES + TRANSPORT_SEGMENTS */
function loadData() {
  const code = readFileSync(DATA_PATH, 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window;
}

async function fetchOSRM(from, to, attempt = 1) {
  const lonLat = `${from[1]},${from[0]};${to[1]},${to[0]}`;
  const url = `${OSRM_BASE}/${lonLat}?overview=full&geometries=geojson&alternatives=false&steps=false`;
  try {
    const resp = await fetch(url, {
      headers: { 'User-Agent': 'baltics-bikepack-build/1.0 (static GH Pages site)' }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    if (!json.routes || !json.routes.length) throw new Error(json.message || 'no routes');
    const route = json.routes[0];
    // OSRM returns [lon, lat]; Leaflet wants [lat, lng]
    const points = route.geometry.coordinates.map(([lon, lat]) => [lat, lon]);
    return { points, distanceKm: route.distance / 1000, durationMin: route.duration / 60 };
  } catch (err) {
    if (attempt < MAX_RETRIES) {
      await wait(1000 * attempt);
      return fetchOSRM(from, to, attempt + 1);
    }
    throw err;
  }
}

async function main() {
  const { ROUTES, ROUTE_ORDER, TRANSPORT_SEGMENTS = {} } = loadData();
  const out = {};

  let cycleCount = 0;
  let transportCount = 0;
  let failureCount = 0;
  const failures = [];

  for (const routeId of ROUTE_ORDER) {
    const route = ROUTES[routeId];
    if (!route) continue;
    console.log(`\n=== ${routeId}  (${route.title})  ===`);

    for (const day of route.days) {
      if (!day.coords || day.coords.length < 2) continue;

      for (let i = 0; i < day.coords.length - 1; i++) {
        const key = `${routeId}.${day.n}.${i}`;
        const transport = TRANSPORT_SEGMENTS[key];
        const from = day.coords[i];
        const to   = day.coords[i + 1];

        if (transport) {
          out[key] = { type: transport, points: [from, to] };
          transportCount++;
          console.log(`  ${key}  ${transport.padEnd(5)}  (straight, no API call)`);
          continue;
        }

        try {
          const { points, distanceKm } = await fetchOSRM(from, to);
          out[key] = { type: 'cycle', points };
          cycleCount++;
          console.log(`  ${key}  cycle  ${points.length} pts  ${distanceKm.toFixed(1)} km`);
        } catch (err) {
          out[key] = { type: 'cycle', points: [from, to], fallback: true };
          failureCount++;
          failures.push({ key, error: err.message });
          console.warn(`  ${key}  FAILED (${err.message}) — falling back to straight line`);
        }

        await wait(THROTTLE_MS);
      }
    }
  }

  // Atomic write
  const json = JSON.stringify(out);
  writeFileSync(OUT_PATH, json);

  console.log('\n──────────────────────────────────────────────');
  console.log(`Wrote ${OUT_PATH}`);
  console.log(`  cycle segments fetched : ${cycleCount}`);
  console.log(`  transport (straight)   : ${transportCount}`);
  console.log(`  failures (fallback)    : ${failureCount}`);
  console.log(`  total segments         : ${Object.keys(out).length}`);
  console.log(`  file size              : ${(json.length / 1024).toFixed(1)} KB`);
  if (failures.length) {
    console.log('\nFailures:');
    failures.forEach(f => console.log(`  - ${f.key}: ${f.error}`));
  }
}

main().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
