/* All route data inline. Coordinates from SITE-SPEC.md.
   Day colors are progressive shades of each route's accent
   so the map polylines telegraph progress visually. */

window.ROUTE_ORDER = ['A', 'B1', 'B2', 'C1', 'C2'];

window.ROUTES = {

  /* ───────────────── OPTION A ───────────────── */
  A: {
    id: 'A',
    short: 'A',
    title: 'Klaipėda → Riga Coastal',
    tabLabel: 'Klaipėda → Riga',
    subtitle: 'Continuous multi-country EuroVelo 10/13 along the Lithuanian and Latvian coast',
    accent: '#1d6e7a',
    dayColors: ['#e6a93b', '#0d4d57', '#155f6a', '#1d6e7a', '#2a8593', '#3a9faf', '#4eb9c8', '#6ad0dc'],
    summary:
      'The only option that gives a true end-to-end bikepacking feel. Genuinely flat (~125 m gain per 100 km), riders gain a tailwind by going south-to-north, and the route ends at Riga international airport. Day 0 adds the iconic Curonian Spit out-and-back if the calendar allows.',
    stats: {
      distance: '~490 km (+50 km Day 0)',
      days: '7 riding days + Day 0',
      countries: 'Lithuania → Latvia',
      surface: '~70% asphalt · ~30% gravel',
      tires: '35–40 mm minimum',
      flatness: '~125 m gain / 100 km'
    },
    logistics: [
      ['Fly into', 'Vilnius (train/bus 4 h to Klaipėda) or seasonal Palanga airport'],
      ['Fly out of', 'Riga (RIX)'],
      ['Bike rental', 'BBTravel.lt (Klaipėda) · Bike Baltic · City Bike — all support Riga drop-off'],
      ['Trains used', 'Tukums → Riga (Day 7, Vivi rail)'],
      ['Ferries used', 'Klaipėda ↔ Smiltynė (Day 0)'],
      ['Must-book', 'Nida 3–6 months ahead · all other overnights 2–4 weeks ahead'],
      ['Tires', '35–40 mm minimum for Latvian gravel after Kuldīga']
    ],
    /* Bounds chosen so the map zooms to the full corridor */
    mapCenter: [56.1, 21.7],
    mapZoom: 7,
    days: [
      {
        n: 0,
        title: 'Curonian Spit out-and-back',
        from: 'Klaipėda',
        to: 'Nida',
        km: 50,
        surface: '100% dedicated asphalt bike path, traffic-separated',
        elevation: '~155 m total — essentially flat',
        sleep: 'Nida (book months ahead) — or return to Klaipėda',
        poi: ['Parnidis Dune (52 m, panoramic views)', 'Thomas Mann House', 'Amber Gallery', 'Hill of Witches sculpture trail (Juodkrantė)', 'Grey Heron & Cormorant Colony'],
        notes: [
          'Curonian Spit charges €20 vehicle fee Jun–Aug — bicycles ride <strong>free</strong>.',
          'Path ends at the Russian (Kaliningrad) border — do not attempt to cross.',
          'Klaipėda ↔ Smiltynė ferry every 30 min, 7 min crossing, ~€1.70 round trip.',
          'Optional return: speed boat Nida → Klaipėda (~2 h).'
        ],
        markers: [
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Start · ferry across to Smiltynė', type: 'start' },
          { lat: 55.7167, lng: 21.1000, name: 'Smiltynė ferry', sub: 'Bikes ride free, every 30 min in summer', type: 'ferry' },
          { lat: 55.5353, lng: 21.1178, name: 'Juodkrantė', sub: 'Hill of Witches · Heron Colony', type: 'poi' },
          { lat: 55.3028, lng: 21.0081, name: 'Nida', sub: 'Sleep · book months ahead', type: 'sleep' }
        ],
        coords: [[55.7033, 21.1443], [55.7167, 21.1000], [55.5353, 21.1178], [55.3028, 21.0081]]
      },
      {
        n: 1,
        title: 'Klaipėda → Palanga',
        from: 'Klaipėda',
        to: 'Palanga',
        km: 33,
        surface: 'Mostly paved bike path along the coast',
        elevation: 'Minimal',
        sleep: 'Palanga — resort town, abundant hotels at all price points',
        poi: ['Palanga Amber Museum', 'Birutė Park', 'Palanga Pier (470 m, longest in Lithuania)', 'Botanical Garden'],
        notes: ['Easy opener after the rest day or transit day.'],
        markers: [
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Start', type: 'start' },
          { lat: 55.7667, lng: 21.0833, name: 'Karklė', sub: 'Coastal village', type: 'poi' },
          { lat: 55.9175, lng: 21.0686, name: 'Palanga', sub: 'Sleep · resort town', type: 'sleep' }
        ],
        coords: [[55.7033, 21.1443], [55.7667, 21.0833], [55.9175, 21.0686]]
      },
      {
        n: 2,
        title: 'Palanga → Skuodas',
        from: 'Palanga',
        to: 'Skuodas',
        km: 55,
        surface: 'Mix of paved roads and some gravel near the border',
        elevation: 'Gentle rolling, well under threshold',
        sleep: 'Skuodas — small town, guesthouses (or Mosėdis nearby)',
        poi: ['Mosėdis Boulder Museum (largest collection of glacial boulders in Lithuania)', 'Samogitian cultural area'],
        notes: ['Būtingė/Šventoji border area has a weak section with some traffic exposure on the A11 — ride with care.'],
        markers: [
          { lat: 55.9175, lng: 21.0686, name: 'Palanga', sub: 'Start', type: 'start' },
          { lat: 56.0278, lng: 21.0833, name: 'Šventoji', sub: 'Border-area village', type: 'poi' },
          { lat: 56.2708, lng: 21.5281, name: 'Skuodas', sub: 'Sleep · guesthouses', type: 'sleep' }
        ],
        coords: [[55.9175, 21.0686], [56.0278, 21.0833], [56.2708, 21.5281]]
      },
      {
        n: 3,
        title: 'Skuodas → Liepāja',
        from: 'Skuodas',
        to: 'Liepāja',
        km: 59,
        surface: 'Paved roads, some gravel',
        elevation: 'Flat',
        sleep: 'Liepāja — full-service city. Promenade Hotel, Fontaine Hotel, others',
        poi: ['Liepāja Beach (Blue Flag)', 'Karosta Prison museum/hostel (Soviet-era)', 'St. Joseph Cathedral', 'Liepāja Old Town'],
        notes: ['Cross into Latvia. Both EU/Schengen — straightforward border.'],
        markers: [
          { lat: 56.2708, lng: 21.5281, name: 'Skuodas', sub: 'Start', type: 'start' },
          { lat: 56.5358, lng: 21.1672, name: 'Grobiņa', sub: 'Latvian village', type: 'poi' },
          { lat: 56.5047, lng: 21.0109, name: 'Liepāja', sub: 'Sleep · full-service city', type: 'sleep' }
        ],
        coords: [[56.2708, 21.5281], [56.5358, 21.1672], [56.5047, 21.0109]]
      },
      {
        n: 4,
        title: 'Liepāja → Pāvilosta',
        from: 'Liepāja',
        to: 'Pāvilosta',
        km: 56,
        surface: 'Mostly good asphalt along the Latvian coast',
        elevation: 'Flat coastal',
        sleep: 'Pāvilosta — small fishing village. Vēju Paradīze, Pāvilosta Hotel, coastal cabins',
        poi: ['Pāvilosta harbour and beach', 'Akmensrags Lighthouse (westernmost point of Latvia)', 'Wild Latvian coastline'],
        notes: ['Unexpectedly good asphalt despite Latvia\'s overall gravel reputation — enjoy it.'],
        markers: [
          { lat: 56.5047, lng: 21.0109, name: 'Liepāja', sub: 'Start', type: 'start' },
          { lat: 56.6833, lng: 21.1333, name: 'Vērgale', sub: 'Coastal village', type: 'poi' },
          { lat: 56.8891, lng: 21.1794, name: 'Pāvilosta', sub: 'Sleep · fishing village', type: 'sleep' }
        ],
        coords: [[56.5047, 21.0109], [56.6833, 21.1333], [56.8891, 21.1794]]
      },
      {
        n: 5,
        title: 'Pāvilosta → Kuldīga',
        from: 'Pāvilosta',
        to: 'Kuldīga',
        km: 60,
        surface: 'Asphalt transitioning to some gravel',
        elevation: 'Gentle',
        sleep: 'Kuldīga — Hotel Kursa, Metropole, Jēkaba Sēta',
        poi: ['Ventas Rumba — widest waterfall in Europe (249 m wide)', 'Kuldīga Old Town brick architecture', 'Kuldīga Bridge', 'Vimba fish-jumping season (unique local tradition)'],
        notes: ['One of the most photogenic stops on the route.'],
        markers: [
          { lat: 56.8891, lng: 21.1794, name: 'Pāvilosta', sub: 'Start', type: 'start' },
          { lat: 56.9917, lng: 21.3722, name: 'Jūrkalne', sub: 'Coastal village', type: 'poi' },
          { lat: 56.9677, lng: 21.9681, name: 'Kuldīga', sub: 'Sleep · Ventas Rumba waterfall', type: 'sleep' }
        ],
        coords: [[56.8891, 21.1794], [56.9917, 21.3722], [56.9677, 21.9681]]
      },
      {
        n: 6,
        title: 'Kuldīga → Kandava',
        from: 'Kuldīga',
        to: 'Kandava',
        km: 55,
        surface: 'The famous Baltic gravel roads begin here. Expect gravel and forest road sections',
        elevation: 'Gentle rolling',
        sleep: 'Kandava — small town, guesthouses (or Sabile nearby)',
        poi: ['Sabile Wine Hill (northernmost open-air vineyard, Guinness)', 'Abava River valley ("Switzerland of Kurzeme" — mild)', 'Kandava Castle ruins'],
        notes: ['Tire choice matters today — 35–40 mm minimum.'],
        markers: [
          { lat: 56.9677, lng: 21.9681, name: 'Kuldīga', sub: 'Start', type: 'start' },
          { lat: 57.0417, lng: 22.5750, name: 'Sabile', sub: 'Northernmost open-air vineyard', type: 'poi' },
          { lat: 57.0378, lng: 22.7686, name: 'Kandava', sub: 'Sleep · small town', type: 'sleep' }
        ],
        coords: [[56.9677, 21.9681], [57.0417, 22.5750], [57.0378, 22.7686]]
      },
      {
        n: 7,
        title: 'Kandava → Tukums + train to Riga',
        from: 'Kandava',
        to: 'Riga',
        km: '40 + train',
        surface: 'Mix of gravel and paved',
        elevation: 'Flat',
        sleep: 'Riga — capital city, abundant accommodation',
        poi: ['Tukums Old Town', 'Riga Old Town (UNESCO)', 'Art Nouveau district', 'Central Market (Zeppelin hangars)', 'Freedom Monument'],
        notes: [
          'Train Tukums → Riga (Vivi rail, ~1 hour). This shortcut is <strong>operator-standard</strong> — the suburban approach to Riga is busy and unpleasant on a bike.',
          'Buy luggage ticket on the Vivi app or at the station.'
        ],
        markers: [
          { lat: 57.0378, lng: 22.7686, name: 'Kandava', sub: 'Start', type: 'start' },
          { lat: 56.9667, lng: 23.1553, name: 'Tukums', sub: 'Train to Riga', type: 'transport' },
          { lat: 56.9496, lng: 24.1052, name: 'Riga', sub: 'Sleep · finish · airport (RIX)', type: 'sleep' }
        ],
        coords: [[57.0378, 22.7686], [56.9667, 23.1553], [56.9496, 24.1052]]
      }
    ]
  },

  /* ───────────────── OPTION B1 ───────────────── */
  B1: {
    id: 'B1',
    short: 'B1',
    title: 'Saaremaa + Muhu Loop',
    tabLabel: 'Saaremaa Loop',
    subtitle: 'Estonia\'s flagship island circuit — 5 riding days plus a Kuressaare rest day',
    accent: '#c75d3a',
    dayColors: ['#7a2f17', '#9a4422', '#b85130', '#c75d3a', '#d77a55', '#e29c79'],
    summary:
      'The most polished cycling destination in the Baltics. Almost perfectly flat island roads with very light traffic, well-signed, and the densest accommodation cluster on any Baltic island (Kuressaare\'s spa-hotel cluster). A circular route returning to the same ferry terminal you started from.',
    stats: {
      distance: '~280 km',
      days: '5 riding days + 1 rest day',
      countries: 'Estonia',
      surface: '~65% paved · ~25% gravel · ~10% cycle path',
      tires: '32 mm fine · 35 mm comfortable',
      flatness: 'Almost perfectly flat'
    },
    logistics: [
      ['Fly into / out of', 'Tallinn (TLL)'],
      ['Bike rental', 'City Bike has a Kuressaare office; also rentable in Tallinn with island delivery'],
      ['Ferries', 'Virtsu ↔ Kuivastu — frequent, ~20 min, bike-friendly (cars queue, bikes skip ahead)'],
      ['Route shape', 'Circular — start and end at the Virtsu/Kuivastu ferry terminal'],
      ['Bus/transit', 'Tallinn → Virtsu ~2 h, or Tallinn → Kuressaare direct ~4 h (includes ferry)'],
      ['Must-book', 'Kuressaare spa hotels 4+ weeks ahead. Leisi/Kihelkonna fewer options — book early']
    ],
    mapCenter: [58.45, 22.6],
    mapZoom: 9,
    days: [
      {
        n: 1,
        title: 'Mainland → Muhu → Orissaare',
        from: 'Virtsu',
        to: 'Orissaare',
        km: 50,
        surface: 'Paved quiet roads',
        elevation: 'Flat',
        sleep: 'Orissaare area — guesthouses, tourist farms',
        poi: ['Koguva village (traditional thatched-roof houses)', 'Väinatamm dam causeway (Muhu → Saaremaa)'],
        notes: ['Bus or drive Tallinn/Pärnu → Virtsu ferry terminal. Bikes board ahead of car queues.'],
        markers: [
          { lat: 58.5733, lng: 23.5103, name: 'Virtsu', sub: 'Mainland ferry terminal', type: 'transport' },
          { lat: 58.5719, lng: 23.3703, name: 'Kuivastu', sub: 'Muhu ferry, ~20 min crossing', type: 'ferry' },
          { lat: 58.5000, lng: 23.2500, name: 'Koguva (Muhu)', sub: 'Traditional thatched village', type: 'poi' },
          { lat: 58.5594, lng: 23.0889, name: 'Orissaare', sub: 'Sleep · guesthouses', type: 'sleep' }
        ],
        coords: [[58.5733, 23.5103], [58.5719, 23.3703], [58.5000, 23.2500], [58.5594, 23.0889]]
      },
      {
        n: 2,
        title: 'Orissaare → Kuressaare',
        from: 'Orissaare',
        to: 'Kuressaare',
        km: 55,
        surface: 'Paved roads',
        elevation: 'Flat',
        sleep: 'Kuressaare — Grand Rose Spa, Georg Ots Spa, Meri Spa, plus B&Bs',
        poi: ['Kaali Meteorite Crater (3,500 yrs old)', 'Angla Windmill Hill', 'Kuressaare Episcopal Castle (best-preserved medieval castle in the Baltics)'],
        notes: [],
        markers: [
          { lat: 58.5594, lng: 23.0889, name: 'Orissaare', sub: 'Start', type: 'start' },
          { lat: 58.3700, lng: 22.6700, name: 'Kaali Crater', sub: 'Meteorite impact site', type: 'poi' },
          { lat: 58.5100, lng: 22.6200, name: 'Angla Windmills', sub: 'Iconic windmill row', type: 'poi' },
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Sleep · spa hotels', type: 'sleep' }
        ],
        coords: [[58.5594, 23.0889], [58.3700, 22.6700], [58.5100, 22.6200], [58.2489, 22.5039]]
      },
      {
        n: 3,
        title: 'Kuressaare → Sõrve Peninsula → Mändjala',
        from: 'Kuressaare',
        to: 'Mändjala',
        km: 55,
        surface: 'Paved + ~15 km dusty gravel on Sõrve',
        elevation: 'Flat',
        sleep: 'Mändjala (beach area south of Kuressaare) or back to Kuressaare',
        poi: ['Sõrve Lighthouse (southernmost point of Saaremaa)', 'Tehumardi WWII memorial', 'Sõrve military cemetery', 'Wild coastal scenery'],
        notes: ['The Sõrve peninsula is the windiest part of the loop — expect coastal exposure.'],
        markers: [
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Start', type: 'start' },
          { lat: 58.1333, lng: 22.2500, name: 'Tehumardi', sub: 'WWII memorial', type: 'poi' },
          { lat: 57.9072, lng: 22.0564, name: 'Sõrve Lighthouse', sub: 'Southernmost point', type: 'poi' },
          { lat: 58.2100, lng: 22.4600, name: 'Mändjala', sub: 'Sleep · beach area', type: 'sleep' }
        ],
        coords: [[58.2489, 22.5039], [58.1333, 22.2500], [57.9072, 22.0564], [58.2100, 22.4600]]
      },
      {
        n: 4,
        title: 'Rest day in Kuressaare',
        from: 'Kuressaare',
        to: 'Kuressaare',
        km: 0,
        surface: '— (or short local rides)',
        elevation: '—',
        sleep: 'Kuressaare',
        poi: ['Kuressaare Castle museum', 'Spa day', 'Local craft beer', 'Beach', 'Kuressaare promenade'],
        notes: ['Good day for laundry, rest legs, town on foot.'],
        markers: [
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Rest day', type: 'sleep' }
        ],
        coords: [[58.2489, 22.5039]]
      },
      {
        n: 5,
        title: 'Kuressaare → Kihelkonna → Leisi',
        from: 'Kuressaare',
        to: 'Leisi',
        km: 55,
        surface: 'Paved + packed gravel through Vilsandi area',
        elevation: 'Modest western Saaremaa rises (Karujärve area) — gentle',
        sleep: 'Leisi — guesthouses, tourist farms. Loona Manor (near Kihelkonna) excellent',
        poi: ['Kihelkonna Church (one of Estonia\'s oldest)', 'Vilsandi National Park viewpoint', 'Panga Cliff (highest cliff on Saaremaa, 21 m)', 'Karujärve forest'],
        notes: [],
        markers: [
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Start', type: 'start' },
          { lat: 58.3647, lng: 22.0136, name: 'Kihelkonna', sub: 'Old church · Loona Manor', type: 'poi' },
          { lat: 58.5253, lng: 22.1689, name: 'Panga Cliff', sub: 'Highest cliff on Saaremaa', type: 'poi' },
          { lat: 58.5594, lng: 22.7639, name: 'Leisi', sub: 'Sleep · guesthouses', type: 'sleep' }
        ],
        coords: [[58.2489, 22.5039], [58.3647, 22.0136], [58.5253, 22.1689], [58.5594, 22.7639]]
      },
      {
        n: 6,
        title: 'Leisi → Orissaare → Muhu → Ferry',
        from: 'Leisi',
        to: 'Virtsu',
        km: 55,
        surface: 'Paved',
        elevation: 'Flat',
        sleep: 'Muhu (Pädaste Manor — luxury) or continue to mainland',
        poi: ['Orissaare fortress remains', 'Muhu Ostrich Farm', 'Koguva fishing village (revisit or skip)'],
        notes: ['Catch Kuivastu → Virtsu ferry, then bus/taxi/train to Tallinn or Pärnu.'],
        markers: [
          { lat: 58.5594, lng: 22.7639, name: 'Leisi', sub: 'Start', type: 'start' },
          { lat: 58.5594, lng: 23.0889, name: 'Orissaare', sub: 'Crossing back through Saaremaa', type: 'poi' },
          { lat: 58.5719, lng: 23.3703, name: 'Kuivastu', sub: 'Ferry to mainland', type: 'ferry' },
          { lat: 58.5733, lng: 23.5103, name: 'Virtsu', sub: 'Mainland · onward to Tallinn', type: 'transport' }
        ],
        coords: [[58.5594, 22.7639], [58.5594, 23.0889], [58.5719, 23.3703], [58.5733, 23.5103]]
      }
    ]
  },

  /* ───────────────── OPTION B2 ───────────────── */
  B2: {
    id: 'B2',
    short: 'B2',
    title: 'Saaremaa + Hiiumaa Island Chain',
    tabLabel: 'Saaremaa + Hiiumaa',
    subtitle: 'Linear island-chain route across both major Estonian islands — 7 riding days',
    accent: '#9d4624',
    dayColors: ['#5d2a14', '#7a371b', '#9d4624', '#b55430', '#c46641', '#d17e57', '#e0976e'],
    summary:
      'The extended Estonian-islands experience. Adds Hiiumaa — even flatter than Saaremaa, much quieter (population ~9,000), with a lighthouse-collecting character. Connected by the Triigi → Sõru inter-island ferry (book ahead — only 1–4 daily departures). Linear route mainland → Saaremaa → Hiiumaa → mainland.',
    stats: {
      distance: '~350 km',
      days: '7 riding days',
      countries: 'Estonia',
      surface: 'Mostly paved quiet roads · some gravel',
      tires: '32–35 mm',
      flatness: 'Hiiumaa pancake-flat · Saaremaa near-flat'
    },
    logistics: [
      ['Fly into / out of', 'Tallinn (TLL)'],
      ['Bike rental', 'City Bike Tallinn or Kuressaare. One-way drop possible'],
      ['Ferries', 'Virtsu ↔ Kuivastu (start) · Triigi → Sõru (inter-island, LIMITED) · Heltermaa → Rohuküla (end)'],
      ['Critical', 'Triigi → Sõru ferry has only 1–4 daily departures — book in advance at praamid.ee'],
      ['Must-book', 'Kärdla limited inventory; Triigi area even more so. Book everything 4+ weeks ahead'],
      ['Density', 'Hiiumaa accommodation thinner than Saaremaa — plan carefully']
    ],
    mapCenter: [58.7, 22.7],
    mapZoom: 8,
    days: [
      {
        n: 1,
        title: 'Virtsu → Muhu → Orissaare',
        from: 'Virtsu',
        to: 'Orissaare',
        km: 50,
        surface: 'Paved',
        elevation: 'Flat',
        sleep: 'Orissaare area',
        poi: ['Koguva village', 'Muhu causeway'],
        notes: [],
        markers: [
          { lat: 58.5733, lng: 23.5103, name: 'Virtsu', sub: 'Mainland start', type: 'start' },
          { lat: 58.5719, lng: 23.3703, name: 'Kuivastu', sub: 'Ferry to Muhu', type: 'ferry' },
          { lat: 58.5594, lng: 23.0889, name: 'Orissaare', sub: 'Sleep', type: 'sleep' }
        ],
        coords: [[58.5733, 23.5103], [58.5719, 23.3703], [58.5594, 23.0889]]
      },
      {
        n: 2,
        title: 'Orissaare → Kuressaare',
        from: 'Orissaare',
        to: 'Kuressaare',
        km: 55,
        surface: 'Paved',
        elevation: 'Flat',
        sleep: 'Kuressaare — spa hotels',
        poi: ['Kaali Crater', 'Angla Windmills', 'Kuressaare Castle'],
        notes: [],
        markers: [
          { lat: 58.5594, lng: 23.0889, name: 'Orissaare', sub: 'Start', type: 'start' },
          { lat: 58.3700, lng: 22.6700, name: 'Kaali Crater', sub: 'Meteorite site', type: 'poi' },
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Sleep · spa hotels', type: 'sleep' }
        ],
        coords: [[58.5594, 23.0889], [58.3700, 22.6700], [58.2489, 22.5039]]
      },
      {
        n: 3,
        title: 'Kuressaare → Sõrve Peninsula loop',
        from: 'Kuressaare',
        to: 'Kuressaare',
        km: 55,
        surface: 'Paved + gravel',
        elevation: 'Flat',
        sleep: 'Kuressaare (second night)',
        poi: ['Sõrve Lighthouse', 'Tehumardi WWII memorial'],
        notes: ['Loop south then back — good day to leave heavy gear in the hotel.'],
        markers: [
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Start & end', type: 'sleep' },
          { lat: 58.1333, lng: 22.2500, name: 'Tehumardi', sub: 'WWII memorial', type: 'poi' },
          { lat: 57.9072, lng: 22.0564, name: 'Sõrve Lighthouse', sub: 'Southernmost point', type: 'poi' }
        ],
        coords: [[58.2489, 22.5039], [58.1333, 22.2500], [57.9072, 22.0564], [58.2489, 22.5039]]
      },
      {
        n: 4,
        title: 'Kuressaare → Panga Cliff → Triigi',
        from: 'Kuressaare',
        to: 'Triigi',
        km: 60,
        surface: 'Paved + packed gravel',
        elevation: 'Modest western rises, then flat',
        sleep: 'Triigi area — limited (or Leisi ~10 km detour)',
        poi: ['Panga Cliff', 'Kihelkonna Church', 'Northern Saaremaa forest roads'],
        notes: ['Plan to arrive at Triigi in time for the next-morning ferry — pre-book it.'],
        markers: [
          { lat: 58.2489, lng: 22.5039, name: 'Kuressaare', sub: 'Start', type: 'start' },
          { lat: 58.3647, lng: 22.0136, name: 'Kihelkonna', sub: 'Old church', type: 'poi' },
          { lat: 58.5253, lng: 22.1689, name: 'Panga Cliff', sub: 'Highest cliff', type: 'poi' },
          { lat: 58.6014, lng: 22.6647, name: 'Triigi', sub: 'Sleep · ferry tomorrow', type: 'sleep' }
        ],
        coords: [[58.2489, 22.5039], [58.3647, 22.0136], [58.5253, 22.1689], [58.6014, 22.6647]]
      },
      {
        n: 5,
        title: 'Ferry to Hiiumaa → Kärdla',
        from: 'Triigi',
        to: 'Kärdla',
        km: 50,
        surface: 'Paved quiet roads',
        elevation: 'Pancake-flat',
        sleep: 'Kärdla — Hiiumaa\'s capital. Padu Hotel and others',
        poi: ['Sõru harbour', 'Kassari island and causeway', 'Kärdla town park', 'Hiiumaa Museum'],
        notes: ['<strong>Critical:</strong> Triigi → Sõru ferry only 1–4 departures per day. Book the specific departure online ahead.'],
        markers: [
          { lat: 58.6014, lng: 22.6647, name: 'Triigi', sub: 'Saaremaa ferry departure', type: 'ferry' },
          { lat: 58.6947, lng: 22.5186, name: 'Sõru', sub: 'Hiiumaa arrival', type: 'ferry' },
          { lat: 58.7833, lng: 22.7833, name: 'Kassari', sub: 'Island & causeway', type: 'poi' },
          { lat: 58.9958, lng: 22.7497, name: 'Kärdla', sub: 'Sleep · Hiiumaa capital', type: 'sleep' }
        ],
        coords: [[58.6014, 22.6647], [58.6947, 22.5186], [58.7833, 22.7833], [58.9958, 22.7497]]
      },
      {
        n: 6,
        title: 'Kärdla → Kõpu Lighthouse → Kärdla loop',
        from: 'Kärdla',
        to: 'Kärdla',
        km: 55,
        surface: 'Paved + some forest gravel',
        elevation: 'Flat',
        sleep: 'Kärdla (second night) or Kõrgessaare',
        poi: ['Kõpu Lighthouse (one of the oldest continuously operating lighthouses in the world, built 1531)', 'Tahkuna Lighthouse (northernmost point)', 'Ristna Lighthouse (westernmost)'],
        notes: ['Hiiumaa is THE lighthouse island.'],
        markers: [
          { lat: 58.9958, lng: 22.7497, name: 'Kärdla', sub: 'Start & end', type: 'sleep' },
          { lat: 58.9150, lng: 22.1975, name: 'Kõpu Lighthouse', sub: 'Built 1531', type: 'poi' },
          { lat: 58.9219, lng: 22.0586, name: 'Ristna Lighthouse', sub: 'Westernmost', type: 'poi' }
        ],
        coords: [[58.9958, 22.7497], [58.9150, 22.1975], [58.9219, 22.0586], [58.9958, 22.7497]]
      },
      {
        n: 7,
        title: 'Kärdla → Heltermaa → Ferry to mainland',
        from: 'Kärdla',
        to: 'Haapsalu',
        km: 45,
        surface: 'Paved',
        elevation: 'Flat',
        sleep: 'Haapsalu (spa resort town) or continue to Tallinn',
        poi: ['Heltermaa harbour area', 'Haapsalu Episcopal Castle', 'Haapsalu promenade', 'Tchaikovsky bench'],
        notes: ['Heltermaa → Rohuküla ferry is frequent and bike-friendly. Bus/taxi to Haapsalu (~10 km), then bus/train to Tallinn.'],
        markers: [
          { lat: 58.9958, lng: 22.7497, name: 'Kärdla', sub: 'Start', type: 'start' },
          { lat: 58.8697, lng: 23.0464, name: 'Heltermaa', sub: 'Hiiumaa ferry departure', type: 'ferry' },
          { lat: 58.9086, lng: 23.4236, name: 'Rohuküla', sub: 'Mainland arrival', type: 'ferry' },
          { lat: 58.9431, lng: 23.5403, name: 'Haapsalu', sub: 'Sleep · spa resort', type: 'sleep' }
        ],
        coords: [[58.9958, 22.7497], [58.8697, 23.0464], [58.9086, 23.4236], [58.9431, 23.5403]]
      }
    ]
  },

  /* ───────────────── OPTION C1 ───────────────── */
  C1: {
    id: 'C1',
    short: 'C1',
    title: 'Three-Country Capital Sampler',
    tabLabel: 'Capital Sampler',
    subtitle: 'Cherry-pick the best riding in each country, with train hops between capitals — 7 days',
    accent: '#2c4a2c',
    dayColors: ['#1c3a1c', '#244524', '#2c4a2c', '#3a5e3a', '#487348', '#5a8a5a', '#6f9f6f'],
    summary:
      'Cherry-picks only the best riding in each country, using the new Vilnius → Riga → Tallinn rail connection (launched Dec 2024) to skip the mediocre connecting sections. You ride only A-tier segments. More city time, less saddle time. Trade-off: less continuous bikepacking, more cycling holiday.',
    stats: {
      distance: '~250–300 km cycling',
      days: '7 days',
      countries: 'Lithuania → Latvia → Estonia',
      surface: 'A-tier paved + bike paths',
      tires: '32–35 mm',
      flatness: 'Gentle to flat throughout'
    },
    logistics: [
      ['Fly into', 'Vilnius (VNO)'],
      ['Fly out of', 'Tallinn (TLL)'],
      ['Bike rental', 'Rent in Vilnius and take on trains, OR rent per-country (more hassle). Cross-border one-way Vilnius → Tallinn €55/bike (City Bike network)'],
      ['Trains used', 'Vilnius → Klaipėda (Day 2) · Klaipėda → Riga (Day 4 — may need bus) · Riga → Tallinn (Day 5)'],
      ['Train bike fees', 'LTG Link int\'l €10 flat · Elron electric FREE Apr–Oct · LuxExpress bus FREE but only 3 bikes/departure'],
      ['Critical', 'Book train bike spots the moment booking opens. August LuxExpress bike spots sell out weeks ahead'],
      ['Must-book', 'Nida (months ahead) · Lahemaa manors (weeks ahead) · all train bike spots']
    ],
    mapCenter: [57.3, 24.4],
    mapZoom: 6,
    days: [
      {
        n: 1,
        title: 'Arrive Vilnius, Trakai loop',
        from: 'Vilnius',
        to: 'Vilnius',
        km: 30,
        surface: 'Paved bike paths + minor roads',
        elevation: 'Gently rolling',
        sleep: 'Vilnius — abundant accommodation',
        poi: ['Trakai Island Castle (red-brick castle on Lake Galvė)', 'Karaim culture', 'Vilnius Old Town (UNESCO) in the evening'],
        notes: ['Rent bikes in Vilnius (Bike Vilnius Velotakas — gravel bikes from €35/day, drops to €24/day for 7+).'],
        markers: [
          { lat: 54.6872, lng: 25.2797, name: 'Vilnius', sub: 'Start · UNESCO Old Town', type: 'sleep' },
          { lat: 54.6378, lng: 24.9344, name: 'Trakai', sub: 'Island Castle', type: 'poi' }
        ],
        coords: [[54.6872, 25.2797], [54.6378, 24.9344], [54.6872, 25.2797]]
      },
      {
        n: 2,
        title: 'Train to Klaipėda → Curonian Spit Day 1',
        from: 'Vilnius',
        to: 'Nida',
        km: 50,
        surface: '100% separated asphalt bike path',
        elevation: 'Essentially flat',
        sleep: 'Nida — book months ahead for August',
        poi: ['Smiltynė ferry crossing', 'Juodkrantė Hill of Witches', 'Grey Heron Colony', 'Pine forest', 'Dune scenery'],
        notes: ['Vilnius → Klaipėda train ~3.5–4 h. Bike fee 45% of 2nd-class fare; reservation required.'],
        markers: [
          { lat: 54.6872, lng: 25.2797, name: 'Vilnius', sub: 'Train departure', type: 'transport' },
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Train arrival · ferry to Spit', type: 'transport' },
          { lat: 55.7167, lng: 21.1000, name: 'Smiltynė', sub: 'Ferry crossing', type: 'ferry' },
          { lat: 55.5353, lng: 21.1178, name: 'Juodkrantė', sub: 'Hill of Witches · Heron colony', type: 'poi' },
          { lat: 55.3028, lng: 21.0081, name: 'Nida', sub: 'Sleep · book months ahead', type: 'sleep' }
        ],
        coords: [[54.6872, 25.2797], [55.7033, 21.1443], [55.7167, 21.1000], [55.5353, 21.1178], [55.3028, 21.0081]]
      },
      {
        n: 3,
        title: 'Curonian Spit Day 2 → Return to Klaipėda',
        from: 'Nida',
        to: 'Klaipėda',
        km: 50,
        surface: '100% separated asphalt bike path (or boat option)',
        elevation: 'Flat',
        sleep: 'Klaipėda',
        poi: ['Parnidis Dune sunrise', 'Thomas Mann House', 'Nida Art Colony', 'Speed boat back along the lagoon'],
        notes: ['Alternative: Nida morning, then speed boat back to Klaipėda (~2 h), afternoon free.'],
        markers: [
          { lat: 55.3028, lng: 21.0081, name: 'Nida', sub: 'Start · Parnidis Dune', type: 'start' },
          { lat: 55.5353, lng: 21.1178, name: 'Juodkrantė', sub: 'Possible ride-back stop', type: 'poi' },
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Sleep', type: 'sleep' }
        ],
        coords: [[55.3028, 21.0081], [55.5353, 21.1178], [55.7033, 21.1443]]
      },
      {
        n: 4,
        title: 'Train/bus to Riga → Jūrmala ride',
        from: 'Klaipėda',
        to: 'Riga',
        km: 40,
        surface: 'Bike path + minor roads, fully paved',
        elevation: 'Flat',
        sleep: 'Riga or Jūrmala',
        poi: ['Jūrmala beach (longest in the Baltics, 33 km of white sand)', 'Wooden Art Nouveau in Jūrmala', 'Dzintari Concert Hall', 'In Riga: Central Market, Old Town, Art Nouveau'],
        notes: ['Klaipėda → Riga: bus (LuxExpress, ~4 h, 3 bike cap) or train via Vilnius. Book bike spots early. Riga ↔ Jūrmala commuter train, 30 min, very frequent.'],
        markers: [
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Bus/train to Riga', type: 'transport' },
          { lat: 56.9496, lng: 24.1052, name: 'Riga', sub: 'Sleep · UNESCO Old Town', type: 'sleep' },
          { lat: 56.9681, lng: 23.7720, name: 'Jūrmala/Dzintari', sub: 'Beach · Art Nouveau', type: 'poi' },
          { lat: 56.9619, lng: 23.8072, name: 'Jūrmala/Majori', sub: 'Resort centre', type: 'poi' }
        ],
        coords: [[55.7033, 21.1443], [56.9496, 24.1052], [56.9681, 23.7720], [56.9619, 23.8072], [56.9496, 24.1052]]
      },
      {
        n: 5,
        title: 'Riga exploration + Train to Tallinn',
        from: 'Riga',
        to: 'Tallinn',
        km: '15–20 (urban, optional)',
        surface: 'Urban paved',
        elevation: 'Flat',
        sleep: 'Tallinn',
        poi: ['Mežaparks', 'Ķīpsala island', 'Canal district', 'Then Tallinn arrival in the evening'],
        notes: ['Riga → Tallinn train ~4.5 h, ~€30.50.'],
        markers: [
          { lat: 56.9496, lng: 24.1052, name: 'Riga', sub: 'Morning ride · afternoon train', type: 'transport' },
          { lat: 59.4370, lng: 24.7536, name: 'Tallinn', sub: 'Sleep · UNESCO Old Town', type: 'sleep' }
        ],
        coords: [[56.9496, 24.1052], [59.4370, 24.7536]]
      },
      {
        n: 6,
        title: 'Tallinn → Lahemaa National Park',
        from: 'Tallinn',
        to: 'Palmse / Lahemaa',
        km: 55,
        surface: 'Paved roads + some forest gravel trails',
        elevation: 'Flat to gently rolling',
        sleep: 'Lahemaa — Vihula Manor, Sagadi Manor Hotel, or Palmse area guesthouses',
        poi: ['Palmse Manor (18th-century estate, beautifully restored)', 'Sagadi Manor', 'Altja fishing village', 'Viru Bog boardwalk (if time)', 'Erratic boulders along the coast'],
        notes: ['Lahemaa is one of the last wild Baltic coastal stretches.'],
        markers: [
          { lat: 59.4370, lng: 24.7536, name: 'Tallinn', sub: 'Start', type: 'start' },
          { lat: 59.5000, lng: 24.8500, name: 'Viimsi', sub: 'Coastal suburb', type: 'poi' },
          { lat: 59.5100, lng: 25.9400, name: 'Palmse / Lahemaa', sub: 'Sleep · manor hotels', type: 'sleep' }
        ],
        coords: [[59.4370, 24.7536], [59.5000, 24.8500], [59.5100, 25.9400]]
      },
      {
        n: 7,
        title: 'Lahemaa loop → Return to Tallinn',
        from: 'Lahemaa',
        to: 'Tallinn',
        km: '40 + train',
        surface: 'Paved + forest trails',
        elevation: 'Gentle',
        sleep: 'Tallinn (final night)',
        poi: ['Käsmu "Captain\'s Village" (boulder beach)', 'Oandu forest trail', 'Beaver Trail', 'Tallinn Old Town in the evening'],
        notes: ['Bus Võsu/Rakvere → Tallinn, or Elron train from Rakvere (bike FREE Apr–Oct on electric trains).'],
        markers: [
          { lat: 59.5700, lng: 25.8500, name: 'Lahemaa loop', sub: 'Start', type: 'start' },
          { lat: 59.6050, lng: 25.9133, name: 'Käsmu', sub: 'Captain\'s Village · boulder beach', type: 'poi' },
          { lat: 59.3464, lng: 26.3549, name: 'Rakvere', sub: 'Train back to Tallinn', type: 'transport' },
          { lat: 59.4370, lng: 24.7536, name: 'Tallinn', sub: 'Sleep · finish', type: 'sleep' }
        ],
        coords: [[59.5700, 25.8500], [59.6050, 25.9133], [59.3464, 26.3549], [59.4370, 24.7536]]
      }
    ]
  },

  /* ───────────────── OPTION C2 ───────────────── */
  C2: {
    id: 'C2',
    short: 'C2',
    title: 'Three-Country Coastal Rider',
    tabLabel: 'Coastal Rider',
    subtitle: 'Two days on each country\'s best coast. Trains only to skip the dull connectors — 8 days',
    accent: '#6f7e3a',
    dayColors: ['#3a4514', '#4d5b1f', '#5d6d2b', '#6f7e3a', '#83924e', '#97a566', '#aab97f', '#bdcb98'],
    summary:
      'The riding-heavy sampler. Instead of hopping between capitals, you spend two days on the best segment of each country\'s coast and use trains only to skip the dull connecting sections. ~100 km more riding than C1, two full days on the best Latvian coastal stretch, and a deeper dose of Lahemaa. Less time in capitals, more time on the road.',
    stats: {
      distance: '~350–400 km cycling',
      days: '8 days',
      countries: 'Lithuania → Latvia → Estonia',
      surface: 'Bike paths LT · asphalt + gravel LV · paved quiet roads EE',
      tires: '35–40 mm',
      flatness: 'Flat to gently rolling'
    },
    logistics: [
      ['Fly into', 'Klaipėda (seasonal Palanga airport) or Vilnius (VNO) + train to Klaipėda'],
      ['Fly out of', 'Tallinn (TLL)'],
      ['Bike rental', 'Klaipėda pickup (BBTravel.lt), Tallinn drop-off. Cross-border one-way supported. Or City Bike network.'],
      ['Trains/buses', 'Klaipėda → Liepāja (bus, Day 3) · Kuldīga → Riga (bus, Day 5) · Riga → Tallinn (train, Day 5) · Rakvere → Tallinn (train, Day 8)'],
      ['Long travel day', 'Day 5: bus + train, ~8 h. Plan an early Kuldīga departure.'],
      ['Critical', 'Same bike-on-train rules as C1. Book all bike spots the moment booking opens.'],
      ['Must-book', 'Nida (months ahead) · Pāvilosta and Kuldīga (limited rooms — 4+ weeks ahead) · Lahemaa manors (weeks ahead)'],
      ['Vs C1', '~100 km more riding · 2 days on the best Latvian coast · deeper into Lahemaa · less time in capitals']
    ],
    mapCenter: [57.5, 23.5],
    mapZoom: 6,
    days: [
      {
        n: 1,
        title: 'Klaipėda → Curonian Spit → Nida',
        from: 'Klaipėda',
        to: 'Nida',
        km: 50,
        surface: '100% separated asphalt bike path',
        elevation: 'Flat (~155 m total)',
        sleep: 'Nida — book months ahead for August',
        poi: ['Smiltynė ferry crossing', 'Juodkrantė Hill of Witches', 'Grey Heron & Cormorant Colony', 'Pine forest', 'Sand dunes'],
        notes: [
          'Klaipėda ↔ Smiltynė ferry every 30 min, 7 min crossing, ~€1.70 round trip. <strong>Bikes ride free.</strong>',
          'Path ends at the Russian (Kaliningrad) border — do not attempt to cross.'
        ],
        markers: [
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Start · ferry to Smiltynė', type: 'start' },
          { lat: 55.7167, lng: 21.1000, name: 'Smiltynė ferry', sub: 'Bikes free, every 30 min', type: 'ferry' },
          { lat: 55.5353, lng: 21.1178, name: 'Juodkrantė', sub: 'Hill of Witches · Heron Colony', type: 'poi' },
          { lat: 55.3028, lng: 21.0081, name: 'Nida', sub: 'Sleep · book months ahead', type: 'sleep' }
        ],
        coords: [[55.7033, 21.1443], [55.7167, 21.1000], [55.5353, 21.1178], [55.3028, 21.0081]]
      },
      {
        n: 2,
        title: 'Nida → Klaipėda + Palanga',
        from: 'Nida',
        to: 'Palanga',
        km: 50,
        surface: 'Spit bike path + ferry + coastal path to Palanga',
        elevation: 'Flat',
        sleep: 'Palanga or Klaipėda',
        poi: ['Parnidis Dune sunrise', 'Thomas Mann House', 'Nida Amber Gallery', 'Palanga Pier (470 m)', 'Palanga Amber Museum', 'Birutė Park'],
        notes: ['Alternative: take the speed boat from Nida back to Klaipėda (~2 h), then ride Klaipėda → Palanga (~30 km).'],
        markers: [
          { lat: 55.3028, lng: 21.0081, name: 'Nida', sub: 'Start · Parnidis Dune', type: 'start' },
          { lat: 55.7167, lng: 21.1000, name: 'Smiltynė ferry', sub: 'Spit ride ends · 7 min crossing', type: 'ferry' },
          { lat: 55.7033, lng: 21.1443, name: 'Klaipėda', sub: 'Continue north to Palanga', type: 'transport' },
          { lat: 55.9175, lng: 21.0686, name: 'Palanga', sub: 'Sleep · resort town', type: 'sleep' }
        ],
        coords: [[55.3028, 21.0081], [55.7167, 21.1000], [55.7033, 21.1443], [55.9175, 21.0686]]
      },
      {
        n: 3,
        title: 'Train/bus to Liepāja → Pāvilosta',
        from: 'Liepāja',
        to: 'Pāvilosta',
        km: 56,
        surface: 'Mostly good asphalt along the Latvian coast (unexpectedly well-paved)',
        elevation: 'Flat',
        sleep: 'Pāvilosta — Vēju Paradīze, Pāvilosta Hotel, coastal cabins',
        poi: ['Liepāja Beach (Blue Flag)', 'Karosta Prison (quick visit before riding out)', 'Akmensrags Lighthouse', 'Wild Latvian coastline'],
        notes: ['Klaipėda or Palanga → Liepāja by bus (~3–4 h) — no direct train. Pre-book LuxExpress bike spot (3 cap per departure).'],
        markers: [
          { lat: 55.9175, lng: 21.0686, name: 'Palanga', sub: 'Bus departure', type: 'transport' },
          { lat: 56.5047, lng: 21.0109, name: 'Liepāja', sub: 'Bus arrival · ride start', type: 'transport' },
          { lat: 56.6833, lng: 21.1333, name: 'Vērgale', sub: 'Coastal village', type: 'poi' },
          { lat: 56.8891, lng: 21.1794, name: 'Pāvilosta', sub: 'Sleep · fishing village', type: 'sleep' }
        ],
        coords: [[56.5047, 21.0109], [56.6833, 21.1333], [56.8891, 21.1794]]
      },
      {
        n: 4,
        title: 'Pāvilosta → Kuldīga',
        from: 'Pāvilosta',
        to: 'Kuldīga',
        km: 60,
        surface: 'Asphalt transitioning to gravel on the Kuldīga approach',
        elevation: 'Gentle',
        sleep: 'Kuldīga — Hotel Kursa, Metropole, Jēkaba Sēta',
        poi: ['Jūrkalne Bluff (dramatic coastal cliff)', 'Ventas Rumba (widest waterfall in Europe, 249 m)', 'Kuldīga Old Town (red brick)', 'Historic bridge'],
        notes: ['Tire choice matters today — 35–40 mm minimum.'],
        markers: [
          { lat: 56.8891, lng: 21.1794, name: 'Pāvilosta', sub: 'Start', type: 'start' },
          { lat: 56.9917, lng: 21.3722, name: 'Jūrkalne', sub: 'Coastal bluff', type: 'poi' },
          { lat: 56.9677, lng: 21.9681, name: 'Kuldīga', sub: 'Sleep · Ventas Rumba', type: 'sleep' }
        ],
        coords: [[56.8891, 21.1794], [56.9917, 21.3722], [56.9677, 21.9681]]
      },
      {
        n: 5,
        title: 'Kuldīga morning ride + bus & train to Tallinn',
        from: 'Kuldīga',
        to: 'Tallinn',
        km: '15–20 + bus & train',
        surface: 'Mixed urban + transport',
        elevation: 'Flat',
        sleep: 'Tallinn (or Pärnu if doing the Saaremaa variant)',
        poi: ['Vimba salmon jumping the Ventas Rumba waterfall (unique Baltic tradition)', 'Evening arrival in Tallinn Old Town'],
        notes: ['Long travel day (~8 h total). Kuldīga → Riga by bus (~3 h), then train Riga → Tallinn (~4.5 h, ~€30.50). Leave morning, arrive evening.'],
        markers: [
          { lat: 56.9677, lng: 21.9681, name: 'Kuldīga', sub: 'Start · morning ride · then bus', type: 'transport' },
          { lat: 56.9496, lng: 24.1052, name: 'Riga', sub: 'Bus → train transfer', type: 'transport' },
          { lat: 59.4370, lng: 24.7536, name: 'Tallinn', sub: 'Sleep · evening arrival', type: 'sleep' }
        ],
        coords: [[56.9677, 21.9681], [56.9496, 24.1052], [59.4370, 24.7536]]
      },
      {
        n: 6,
        title: 'Tallinn → Lahemaa National Park',
        from: 'Tallinn',
        to: 'Palmse / Lahemaa',
        km: 55,
        surface: 'Paved roads + some forest gravel trails',
        elevation: 'Flat to gently rolling',
        sleep: 'Lahemaa — Vihula Manor, Sagadi Manor Hotel, Palmse area guesthouses',
        poi: ['Palmse Manor (18th-century estate, beautifully restored)', 'Sagadi Manor', 'Altja fishing village', 'Viru Bog boardwalk', 'Coastal erratic boulders'],
        notes: [],
        markers: [
          { lat: 59.4370, lng: 24.7536, name: 'Tallinn', sub: 'Start', type: 'start' },
          { lat: 59.5000, lng: 24.8500, name: 'Viimsi', sub: 'Coastal suburb', type: 'poi' },
          { lat: 59.5100, lng: 25.9400, name: 'Palmse / Lahemaa', sub: 'Sleep · manor hotels', type: 'sleep' }
        ],
        coords: [[59.4370, 24.7536], [59.5000, 24.8500], [59.5100, 25.9400]]
      },
      {
        n: 7,
        title: 'Lahemaa coastal loop',
        from: 'Lahemaa',
        to: 'Võsu',
        km: 50,
        surface: 'Paved + forest trails',
        elevation: 'Gentle',
        sleep: 'Lahemaa (second night) or Võsu',
        poi: ['Käsmu "Captain\'s Village" and boulder beach', 'Oandu old-growth forest trail', 'Beaver Trail', 'Vergi harbour'],
        notes: ['Two-night Lahemaa stay lets you ride loops without packing up.'],
        markers: [
          { lat: 59.5100, lng: 25.9400, name: 'Lahemaa / Palmse', sub: 'Start', type: 'start' },
          { lat: 59.6050, lng: 25.9133, name: 'Käsmu', sub: 'Captain\'s Village · boulder beach', type: 'poi' },
          { lat: 59.5850, lng: 26.0500, name: 'Vergi', sub: 'Harbour', type: 'poi' },
          { lat: 59.5750, lng: 25.9600, name: 'Võsu', sub: 'Sleep', type: 'sleep' }
        ],
        coords: [[59.5100, 25.9400], [59.6050, 25.9133], [59.5850, 26.0500], [59.5750, 25.9600]]
      },
      {
        n: 8,
        title: 'Võsu → Rakvere → Train to Tallinn',
        from: 'Võsu',
        to: 'Tallinn',
        km: '40 + train',
        surface: 'Paved',
        elevation: 'Flat',
        sleep: 'Tallinn (final night)',
        poi: ['Rakvere Castle (medieval fortress with interactive museum)', 'Tallinn Old Town', 'Telliskivi Creative City', 'Kadriorg Park'],
        notes: ['Elron Rakvere → Tallinn (~1.5 h). Bikes <strong>FREE Apr–Oct</strong> on electric trains.'],
        markers: [
          { lat: 59.5750, lng: 25.9600, name: 'Võsu', sub: 'Start', type: 'start' },
          { lat: 59.3464, lng: 26.3549, name: 'Rakvere', sub: 'Castle · train to Tallinn', type: 'transport' },
          { lat: 59.4370, lng: 24.7536, name: 'Tallinn', sub: 'Sleep · finish', type: 'sleep' }
        ],
        coords: [[59.5750, 25.9600], [59.3464, 26.3549], [59.4370, 24.7536]]
      }
    ]
  }
};

/* Transport segment classifications.
   Keys are `<routeId>.<dayN>.<segmentIdx>` where segmentIdx is the
   position in day.coords (0 = first pair, 1 = second pair, etc).
   Anything not listed here is treated as a cycling segment and
   gets a real OSRM bike geometry. Listed segments stay as straight
   dashed lines visually distinct from cycling. */
window.TRANSPORT_SEGMENTS = {
  // Option A — Klaipėda → Riga
  'A.0.0': 'ferry',   // Klaipėda → Smiltynė
  'A.7.1': 'train',   // Tukums → Riga (Vivi rail shortcut)

  // Option B1 — Saaremaa Loop
  'B1.1.0': 'ferry',  // Virtsu → Kuivastu
  'B1.6.2': 'ferry',  // Kuivastu → Virtsu

  // Option B2 — Saaremaa + Hiiumaa
  'B2.1.0': 'ferry',  // Virtsu → Kuivastu
  'B2.5.0': 'ferry',  // Triigi → Sõru (inter-island)
  'B2.7.1': 'ferry',  // Heltermaa → Rohuküla

  // Option C1 — Capital Sampler
  'C1.2.0': 'train',  // Vilnius → Klaipėda (LTG Link)
  'C1.2.1': 'ferry',  // Klaipėda → Smiltynė
  'C1.4.0': 'train',  // Klaipėda → Riga (bus or train)
  'C1.4.3': 'train',  // Jūrmala/Majori → Riga (commuter back)
  'C1.5.0': 'train',  // Riga → Tallinn
  'C1.7.2': 'train',  // Rakvere → Tallinn

  // Option C2 — Coastal Rider
  'C2.1.0': 'ferry',  // Klaipėda → Smiltynė
  'C2.2.1': 'ferry',  // Smiltynė → Klaipėda (return crossing)
  'C2.5.0': 'bus',    // Kuldīga → Riga
  'C2.5.1': 'train',  // Riga → Tallinn
  'C2.8.1': 'train'   // Rakvere → Tallinn
};

