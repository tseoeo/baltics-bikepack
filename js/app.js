/* Baltic Bikepacking — app shell.
   Renders tabs, route hero, Leaflet map, day cards, logistics.

   SECURITY NOTE
   -------------
   This is a fully static site. All content originates from data.js
   which is authored by hand. No user input, no URL parameters, no
   fetch responses reach the DOM. The few innerHTML/divIcon/popup
   sites below all interpolate strings that have either been
   hand-authored (day.notes contain intentional <strong> tags) or
   passed through escapeHtml(). Leaflet's divIcon and bindPopup
   APIs only accept HTML strings, so those are unavoidable. */

(function () {
  'use strict';

  /* ───────── helpers ───────── */
  const $ = (sel, root = document) => root.querySelector(sel);

  /* DOM builder. Use `text` for safe text nodes; `html` only for
     callers that pass already-trusted strings (we use it only for
     authored day notes which intentionally contain <strong>). */
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else if (k === 'data') for (const [dk, dv] of Object.entries(v)) node.setAttribute('data-' + dk, dv);
      else node.setAttribute(k, v);
    }
    for (const c of [].concat(children)) {
      if (c == null) continue;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  /* ───────── state ───────── */
  let activeRouteId = null;
  let leafletMap = null;

  /* OSRM-derived geometries, keyed by `<routeId>.<dayN>.<segIdx>`.
     Built offline by build/fetch-routes.mjs and shipped as routes.json.
     Falls back to straight lines (using day.coords pairs) if the file
     can't be loaded. */
  let geometryCache = {};
  let geometryReady = false;

  async function loadGeometry() {
    try {
      const resp = await fetch('routes.json', { cache: 'force-cache' });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      geometryCache = await resp.json();
      geometryReady = true;
    } catch (err) {
      console.warn('routes.json not available, falling back to straight lines:', err);
      geometryCache = {};
      geometryReady = false;
    }
  }

  /* Transport-segment color shared across all routes: subdued blue-grey
     so cycling day-colors stay dominant, but distinct from any route accent. */
  const TRANSPORT_COLOR = '#5d6e8a';

  /* ───────── tab rendering ───────── */
  function renderTabs() {
    const tabsContainer = $('#routeTabs');
    tabsContainer.textContent = '';
    window.ROUTE_ORDER.forEach((id) => {
      const route = window.ROUTES[id];
      const tab = el(
        'button',
        {
          class: 'tab',
          role: 'tab',
          id: 'tab-' + id,
          'aria-controls': 'panel-' + id,
          'aria-selected': 'false',
          tabindex: '-1',
          style: '--tab-color: ' + route.accent + ';',
          onclick: () => selectRoute(id, true)
        },
        [
          el('span', { class: 'tab-id', text: route.short }),
          document.createTextNode(route.tabLabel)
        ]
      );
      tabsContainer.appendChild(tab);
    });
  }

  function selectRoute(id, updateHash) {
    if (id === activeRouteId) return;
    activeRouteId = id;

    document.querySelectorAll('.tab').forEach((tab) => {
      const isActive = tab.id === 'tab-' + id;
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    renderRoute(window.ROUTES[id]);

    if (updateHash) {
      history.replaceState(null, '', '#' + id);
    }
  }

  /* ───────── per-route render ───────── */
  function renderRoute(route) {
    const root = $('#route-section');
    root.textContent = '';
    root.style.setProperty('--accent', route.accent);

    // Hero
    const heroStats = Object.entries(route.stats).map(([key, value]) =>
      el('div', { class: 'stat' }, [
        el('span', { class: 'stat-label', text: statLabel(key) }),
        el('span', { class: 'stat-value', text: value })
      ])
    );

    const hero = el(
      'div',
      {
        class: 'route-hero',
        id: 'panel-' + route.id,
        role: 'tabpanel',
        'aria-labelledby': 'tab-' + route.id,
        style: '--accent: ' + route.accent + ';'
      },
      [
        el('h2', { text: route.title }),
        el('p', { class: 'subtitle', text: route.subtitle }),
        el('p', { class: 'summary', text: route.summary }),
        el('div', { class: 'route-stats' }, heroStats)
      ]
    );
    root.appendChild(hero);

    // Map
    const mapWrap = el('div', { class: 'map-wrap' });
    const mapNode = el('div', { class: 'map', id: 'leafletMap' });
    mapWrap.appendChild(mapNode);
    mapWrap.appendChild(buildLegend());
    root.appendChild(mapWrap);

    // Section heading
    const ridingDays = route.days.filter((d) => d.n > 0).length;
    const totalKm = route.days.reduce((sum, d) => {
      const m = String(d.km).match(/\d+/);
      return sum + (m ? parseInt(m[0], 10) : 0);
    }, 0);
    const dayZeroSuffix = route.days.some((d) => d.n === 0) ? ' + Day 0' : '';
    root.appendChild(
      el('div', { class: 'section-heading' }, [
        el('h2', { text: 'Day-by-day' }),
        el('span', {
          class: 'meta-line',
          text: ridingDays + dayZeroSuffix + ' riding day' + (ridingDays === 1 ? '' : 's') + ' · ~' + totalKm + ' km'
        })
      ])
    );

    // Day cards
    const grid = el('div', { class: 'days-grid' });
    route.days.forEach((day, idx) => grid.appendChild(buildDayCard(route, day, idx)));
    root.appendChild(grid);

    // Logistics
    root.appendChild(buildLogisticsCard(route));

    // Initialize map last so DOM is sized
    setTimeout(() => initRouteMap(route), 0);
  }

  function statLabel(key) {
    return ({
      distance: 'Distance',
      days: 'Length',
      countries: 'Countries',
      surface: 'Surface',
      tires: 'Tires',
      flatness: 'Flatness'
    })[key] || key;
  }

  function buildLegend() {
    return el('div', { class: 'map-legend' }, [
      legendLine('cycle', 'Cycling (real bike route)'),
      legendLine('transport', 'Train · bus · ferry'),
      legendItem('sleep', 'Overnight'),
      legendItem('poi', 'Point of interest'),
      legendItem('transport-marker', 'Transport stop')
    ]);
  }
  function legendItem(klass, label) {
    return el('span', { class: 'legend-item' }, [
      el('span', { class: 'legend-dot ' + klass, 'aria-hidden': 'true' }),
      document.createTextNode(label)
    ]);
  }
  function legendLine(klass, label) {
    return el('span', { class: 'legend-item' }, [
      el('span', { class: 'legend-line ' + klass, 'aria-hidden': 'true' }),
      document.createTextNode(label)
    ]);
  }

  function buildDayCard(route, day, idx) {
    const dayColor = route.dayColors[idx] || route.accent;
    const card = el('article', {
      class: 'day-card',
      style: '--day-color: ' + dayColor + ';'
    });

    // head
    card.appendChild(
      el('div', { class: 'day-head' }, [
        el('span', { class: 'day-num' + (day.n === 0 ? ' zero' : ''), text: String(day.n) }),
        el('div', { class: 'day-title', text: day.title })
      ])
    );

    // route line
    if (day.from || day.to) {
      card.appendChild(
        el('div', { class: 'day-route' }, [
          document.createTextNode(day.from || ''),
          el('span', { class: 'arrow', text: ' → ' }),
          document.createTextNode(day.to || '')
        ])
      );
    }

    // chips: km, surface
    const chips = el('div', { class: 'day-stats' });
    if (day.km !== undefined && day.km !== null && day.km !== '') {
      chips.appendChild(
        el('span', { class: 'chip km' }, [
          el('strong', { text: day.km === 0 ? 'rest' : day.km + ' km' })
        ])
      );
    }
    if (day.elevation && day.elevation !== '—') {
      chips.appendChild(el('span', { class: 'chip', text: day.elevation }));
    }
    card.appendChild(chips);

    // surface
    if (day.surface && day.surface !== '— (or short local rides)') {
      card.appendChild(
        el('div', { class: 'day-section' }, [
          el('h4', { text: 'Surface' }),
          el('p', { text: day.surface })
        ])
      );
    }

    // sleep
    if (day.sleep) {
      card.appendChild(
        el('div', { class: 'day-section' }, [
          el('h4', { text: 'Overnight' }),
          el('p', { text: day.sleep })
        ])
      );
    }

    // POI
    if (day.poi && day.poi.length) {
      const ul = el('ul');
      day.poi.forEach((p) => ul.appendChild(el('li', { text: p })));
      card.appendChild(
        el('div', { class: 'day-section' }, [
          el('h4', { text: 'See & do' }),
          ul
        ])
      );
    }

    // notes — these are hand-authored in data.js and may contain
    // intentional <strong> tags, so we set innerHTML on a per-note
    // basis. No external input touches this string.
    if (day.notes && day.notes.length) {
      const notesNode = el('div', { class: 'day-notes' });
      day.notes.forEach((n) => notesNode.appendChild(el('p', { html: n })));
      card.appendChild(notesNode);
    }

    return card;
  }

  function buildLogisticsCard(route) {
    const wrap = el('section', { class: 'logistics' }, [
      el('h3', { text: '🧭  Logistics — ' + route.title })
    ]);
    const grid = el('div', { class: 'logistics-grid' });
    route.logistics.forEach(([label, value]) => {
      grid.appendChild(
        el('div', { class: 'log-item' }, [
          el('span', { class: 'log-label', text: label }),
          el('span', { class: 'log-value', text: value })
        ])
      );
    });
    wrap.appendChild(grid);
    return wrap;
  }

  /* ───────── Leaflet rendering ───────── */
  function initRouteMap(route) {
    if (leafletMap) {
      leafletMap.remove();
      leafletMap = null;
    }

    const mapEl = document.getElementById('leafletMap');
    if (!mapEl) return;

    const map = L.map(mapEl, {
      zoomControl: true,
      scrollWheelZoom: false,
      tap: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Polylines: one per segment (consecutive coord-pair within a day).
    // Cycling segments use the OSRM-derived geometry from routes.json
    // and render solid in the day's color. Transport segments
    // (train/bus/ferry) render as dashed straight lines in TRANSPORT_COLOR.
    const allLatLngs = [];
    route.days.forEach((day, dayIdx) => {
      if (!day.coords || day.coords.length < 2) {
        if (day.coords && day.coords.length === 1) allLatLngs.push(day.coords[0]);
        return;
      }
      const dayColor = route.dayColors[dayIdx] || route.accent;

      for (let segIdx = 0; segIdx < day.coords.length - 1; segIdx++) {
        const key = route.id + '.' + day.n + '.' + segIdx;
        const cached = geometryCache[key];
        const fromCoord = day.coords[segIdx];
        const toCoord   = day.coords[segIdx + 1];

        let pts, segType;
        if (cached) {
          pts = cached.points;
          segType = cached.type;
        } else {
          pts = [fromCoord, toCoord];
          segType = 'cycle';  // assume cycle when no cache hit
        }

        const isCycle = segType === 'cycle';
        const lineColor = isCycle ? dayColor : TRANSPORT_COLOR;
        const lineOpts = {
          color: lineColor,
          weight: isCycle ? 5 : 3.5,
          opacity: isCycle ? 0.88 : 0.95,
          lineCap: isCycle ? 'round' : 'butt',
          lineJoin: 'round'
        };
        if (!isCycle) {
          lineOpts.dashArray = '2 9';  // tight dotted look for transport legs
        }

        const segLabel =
          segType === 'cycle' ? 'Cycle' :
          segType === 'ferry' ? 'Ferry' :
          segType === 'train' ? 'Train' :
          segType === 'bus'   ? 'Bus'   : segType;

        const popupHtml =
          '<span class="popup-title">Day ' + escapeHtml(day.n) +
            ' &middot; ' + escapeHtml(segLabel) + '</span>' +
          '<span class="popup-meta">' + escapeHtml(day.from) + ' → ' + escapeHtml(day.to) + '</span>' +
          (day.km ? escapeHtml(day.km) + ' km total day' : '');

        L.polyline(pts, lineOpts).addTo(map).bindPopup(popupHtml);

        // For map fitBounds we just need the segment endpoints, not every
        // OSRM detail point — keeps the bounds calculation cheap.
        allLatLngs.push(fromCoord, toCoord);
      }
    });

    // Markers
    route.days.forEach((day, idx) => {
      if (!day.markers) return;
      const dayColor = route.dayColors[idx] || route.accent;
      day.markers.forEach((m) => {
        const icon = makePinIcon(m.type, dayColor);
        const popupHtml =
          '<span class="popup-title">' + escapeHtml(m.name) + '</span>' +
          '<span class="popup-meta">Day ' + escapeHtml(day.n) + ' · ' + escapeHtml(markerTypeLabel(m.type)) + '</span>' +
          (m.sub ? '<div>' + escapeHtml(m.sub) + '</div>' : '');
        L.marker([m.lat, m.lng], { icon, riseOnHover: true })
          .addTo(map)
          .bindPopup(popupHtml);
        allLatLngs.push([m.lat, m.lng]);
      });
    });

    if (allLatLngs.length) {
      map.fitBounds(L.latLngBounds(allLatLngs), { padding: [30, 30] });
    } else {
      map.setView(route.mapCenter, route.mapZoom);
    }

    map.once('click', () => map.scrollWheelZoom.enable());

    leafletMap = map;
  }

  function markerTypeLabel(t) {
    return ({
      start: 'Start',
      sleep: 'Overnight',
      poi: 'Point of interest',
      ferry: 'Ferry',
      transport: 'Transport'
    })[t] || 'Stop';
  }

  function makePinIcon(type, color) {
    const glyph = ({
      start: '▲',
      sleep: '⌂',
      poi: '★',
      ferry: '⛴',
      transport: '🚆'
    })[type] || '•';

    // Leaflet's divIcon requires an HTML string. The only variable
    // interpolations are `type` (a constrained string from data.js
    // constants — escaped anyway) and `color` (a hex literal from
    // route.dayColors). No user input.
    const safeType = escapeHtml(type);
    const styleAttr = (type === 'sleep' || type === 'start') ? '' : ' style="background:' + color + ';"';
    return L.divIcon({
      className: '',
      html: '<div class="pin ' + safeType + '"' + styleAttr + '><span>' + glyph + '</span></div>',
      iconSize: [28, 28],
      iconAnchor: [14, 28],
      popupAnchor: [0, -24]
    });
  }

  /* ───────── boot ───────── */
  async function boot() {
    renderTabs();

    // Load OSRM-cached geometries before first render so the map
    // shows real bike routes immediately.
    await loadGeometry();

    const initial =
      (location.hash && window.ROUTES[location.hash.slice(1)] && location.hash.slice(1)) ||
      window.ROUTE_ORDER[0];
    selectRoute(initial, false);

    window.addEventListener('hashchange', () => {
      const id = location.hash.slice(1);
      if (window.ROUTES[id]) selectRoute(id, false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
