export const SWISS_SPRING = {
  type: 'spring',
  stiffness: 360,
  damping: 32,
  mass: 0.8,
};

export const PROJECT_EDITORIAL = {
  'arvo-frontdesk': {
    eyebrow: '01 · SAAS & CONCURRENCY',
    indexLabel: 'Support Concurrency',
    mechanism: 'Postgres CAS version lock + IST SLA clock',
    context: 'Live Full-Stack Build',
    paragraphs: [
      'When two support agents open the same billing thread at once, naive updates let the second click silently overwrite ownership or send a duplicate reply to the customer.',
      'I chose optimistic Compare-And-Swap versioning on PostgreSQL (returning HTTP 409 VERSION_MISMATCH on stale snapshots) paired with isolated staff notes and a deterministic Mon–Fri 09:30–18:30 IST SLA clock spanning 21 holidays. Rather than holding pessimistic row locks across open browser tabs, stale sessions see a calm inline banner pointing to the current owner.',
    ],
  },
  smarttour: {
    eyebrow: '02 · OFFLINE AI TRAVEL',
    indexLabel: 'Offline AI Travel',
    mechanism: '6 Gemini agents · Zod guard · Dexie cache',
    context: 'Live AI Web App',
    paragraphs: [
      'Travel itineraries routinely fail on mountain routes for two reasons: raw LLM responses drift out of shape and break mobile layouts, and unstable cellular connectivity wipes trip state right when directions are needed.',
      'SmartTour coordinates six specialized Gemini sub-agents behind strict Zod ItinerarySchema validation with compact fallback retries, cross-referenced with OpenStreetMap and weather APIs before caching locally in Dexie IndexedDB. Accepting slightly slower initial generation gave travelers crash-proof itineraries offline.',
    ],
  },
  'smart-incentive-calculator': {
    eyebrow: '03 · FINOPS · PRODUCT CONCEPT',
    indexLabel: 'Payroll Slab Engine',
    mechanism: 'Retroactive brackets + sequential slab checks',
    context: 'Independent Product Concept',
    paragraphs: [
      'Dealership commission brackets apply retroactively across monthly volume, so crossing one extra car lifts the payout rate on every unit already sold—turning manual spreadsheet tracking into reconciliation disputes.',
      'Built as an independent product concept with seeded Nippon Toyota demo data, the engine enforces sequential overlap-free slabs in PostgreSQL, locks approved payouts, and exports PDF statements in one click. Rejecting hardcoded frontend brackets traded stricter admin setup rules for zero-redeploy target updates.',
    ],
  },
  'coastguard-ai': {
    eyebrow: '04 · CLIMATE · 1ST PLACE HACKATHON',
    indexLabel: 'Coastal Risk Console',
    mechanism: 'Mangrove damping engine + Haversine routing',
    context: '1st Place · Zyfer Hackathon',
    paragraphs: [
      'Coastal Kerala wards lacked hyperlocal flood scores that combined tide height and rainfall with shoreline mangrove damping alongside realistic walking times to verified shelters.',
      'Inside the Zyfer National Hackathon timeline, we separated the risk formula (engine.py) and Haversine shelter timing (routing.py) into modular Python behind Streamlit and Folium instead of building a bespoke React map shell. That trade-off won 1st Place and left the scoring modules ready to expose over FastAPI.',
    ],
  },
  'ecu-server': {
    eyebrow: '05 · C++17 · SYSTEMS',
    indexLabel: 'C++ Binary Protocol',
    mechanism: '16B wire framing · read_exact() · 8 workers',
    context: 'C++17 Systems Build',
    paragraphs: [
      'Vehicle telemetry streaming over raw TCP splits unpredictably across recv() calls, so naive fixed-length socket reads silently corrupt frames under concurrent load.',
      'I packed telemetry into a deterministic 16-byte binary struct using network byte order and an XOR checksum, reassembled with read_exact() across an 8-worker bounded 100-fd mutex/condvar pool. Choosing binary framing over HTTP/JSON sacrificed wire readability for minimal overhead—verified across 50 clients, 50,000 packets, and 0 ThreadSanitizer races.',
    ],
  },
};

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Design for the failure path first',
    body: 'Anyone can ship the happy path on fast Wi-Fi. Products earn trust when two agents click at the same millisecond, a mountain network drops, or a payout rule crosses a retroactive cliff.',
  },
  {
    index: '02',
    title: 'Determinism in code, calm on screen',
    body: 'Complex rules—IST holiday clocks, optimistic row locks, strict schema guards—belong in tested server logic so the interface stays obvious in a single glance.',
  },
  {
    index: '03',
    title: 'Treat latency and polish as architecture',
    body: 'Tabular numbers that never jitter, instant keyboard palettes, silent demo pre-warming, and non-jarring conflict states are what separate software people tolerate from software people rely on.',
  },
];

export const VERIFIED_HONORS = [
  '1st Place — Zyfer National Hackathon & HackAthena',
  'Semi-Finalist — Google The Big Code 2026',
  'Runner-Up (Rank 2) — IET India Scholarship Award (South-2 Semi-Final)',
  'Codeforces Specialist (Max 1422) · 500+ DSA problems',
  'NTSE & DST INSPIRE Scholar · PRMO Qualifier',
];

export const CORE_STACK_ROWS = [
  {
    label: 'Product & UI',
    items: 'React, Next.js, TypeScript, JavaScript, Responsive UI, Motion',
  },
  {
    label: 'Backend & Systems',
    items: 'Node.js, Express, PostgreSQL, Prisma, C++17, POSIX Sockets, Python, Docker',
  },
];

export const QUICK_SUMMARY_TEXT = `Krishna Kanhaiya — Full-Stack Product Engineer
B.Tech CSE, CUSAT Kochi ('27 · 8.938 CGPA) · Kochi / Remote
Internships: Edu-Learning Spaze (SWE Intern, Study Plan SQL/Next.js) · Infosys (Backend Intern) · VaultofCodes (Web Dev Intern)
Selected Systems: Arvo Frontdesk (Postgres CAS + IST SLA) · SmartTour (6 Gemini agents + Zod + Dexie offline) · CoastGuard AI (1st Place Zyfer) · ECU TCP Server (C++17, 50k pkts, 0 TSan races)
Links: kanhaiya1krishna@gmail.com | github.com/KrishnaKanhaiya1 | krishnakanhaiya1.github.io/PortfolioWebsite/`;
