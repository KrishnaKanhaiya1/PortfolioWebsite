export const PROFILE = {
  name: 'Krishna Kanhaiya',
  headline: 'Full-Stack Product Developer building travel, SaaS & AI apps end-to-end.',
  proofLine:
    'B.Tech CSE at CUSAT Kochi (8.938 CGPA) · Software Engineering Intern at Edu-Learning Spaze · 2× National Hackathon Winner · Codeforces Specialist.',
  availability: 'Available for freelance & internship · Kochi, India',
  email: 'kanhaiya1krishna@gmail.com',
  github: 'https://github.com/KrishnaKanhaiya1',
  linkedin: 'https://www.linkedin.com/in/krishna-kanhaiya-124080295/',
  leetcode: 'https://leetcode.com/u/krishnakanhaiya/',
  codeforces: 'https://codeforces.com/profile/krishna_kanhaiya',
  resumeFile: 'resume.pdf',
  resumeDownloadName: 'Krishna_Kanhaiya_Resume_2026.pdf',
};

export const CHAPTERS = [
  {
    id: 'arvo-frontdesk',
    stopNumber: '01',
    shortTitle: 'Arvo Frontdesk',
    pillLabel: '01 · Arvo',
    title: 'Arvo Frontdesk',
    subtitle: 'Real-Time Support & Deterministic SLA Engine',
    kind: 'Full-Stack SaaS',
    oneLiner: 'Stops support teams from double-replying, leaking internal notes, or miscounting holiday SLAs.',
    verifiedProof:
      'Optimistic Compare-And-Swap ticket versioning (409 VERSION_MISMATCH) + Mon–Fri 09:30–18:30 IST SLA clock excluding 21 gazetted holidays.',
    domain: 'arvo-frontdesk.vercel.app',
    preview: 'previews/arvo-frontdesk.webp',
    thumb: 'previews/thumbs/arvo-frontdesk.webp',
    previewAlt:
      'Arvo Frontdesk workspace showing operational ticket queues, ARV-101 thread, internal note isolation, and IST SLA metrics',
    designThinking: {
      userConstraint:
        'Support teams sharing live queues need collision-free ticket claims, physically private staff notes, and strict Mon–Fri 09:30–18:30 IST SLA rules across a split Vercel + Render API setup.',
      rejectedTradeOff:
        'Rejected pessimistic DB row locks (SELECT FOR UPDATE) for optimistic Compare-And-Swap (updateMany + version); traded an occasional stale-tab retry for zero idle DB locks, and proxied /api/* on Vercel to keep strict same-origin cookies.',
      changeNext:
        'Add lightweight SSE or WebSocket agent presence (“Meera is currently replying”) so teams avoid most 409 collisions before submitting.',
    },
    highlights: [
      'Conditional updateMany({ id, version }) returns 409 Conflict (VERSION_MISMATCH) on concurrent claims or replies.',
      'Deterministic IST engine pauses outside 09:30–18:30, on weekends, across 21 holidays, and during Waiting on Customer.',
      'Database trigger (prevent_audit_log_modification) blocks UPDATE/DELETE on audit trails; covered by Vitest.',
    ],
    stack: ['React 19', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Vitest'],
    links: {
      live: 'https://arvo-frontdesk.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/arvo-frontdesk',
    },
    caseStudy: {
      demoNote:
        'Live app provides 1-click Lead, Agent, and Client demo sign-in (Render API may take ~15s on first cold wake).',
      architectureCode: `// Atomic Compare-And-Swap in backend/src/routes/tickets.ts
const updateRes = await tx.ticket.updateMany({
  where: { id: ticket.id, version: body.version },
  data: { assigneeId: targetAssigneeId, status: 'ASSIGNED', version: { increment: 1 } }
});
if (updateRes.count !== 1) {
  throw new AppError(409, 'VERSION_MISMATCH', 'Ticket was modified by another agent.');
}`,
      notes: [
        'Separated internal_notes into an isolated PostgreSQL table guarded by requireAgentRole middleware.',
        'Enforced prevent_audit_log_modification trigger in PostgreSQL to reject UPDATE/DELETE on audit trails.',
        'Vercel edge rewrites (/api/* → Render API) enforce same-origin cookies without weakening SameSite rules.',
      ],
    },
  },
  {
    id: 'smarttour',
    stopNumber: '02',
    shortTitle: 'SmartTour',
    pillLabel: '02 · SmartTour',
    title: 'SmartTour',
    subtitle: 'Multi-Agent AI Travel Companion',
    kind: 'Travel & Consumer AI',
    oneLiner: 'Plans structured multi-day trips that validate every AI response and keep working offline.',
    verifiedProof:
      '6-agent Gemini orchestrator guarded by Zod ItinerarySchema + Dexie (IndexedDB) local trip persistence for weak mobile networks.',
    domain: 'smarttour-test.vercel.app',
    preview: 'previews/smarttour.webp',
    thumb: 'previews/thumbs/smarttour.webp',
    previewAlt:
      'SmartTour dashboard displaying 6 active AI agents, smart itinerary planner, food expert, 16+ language translator, and emergency hub',
    designThinking: {
      userConstraint:
        'Travelers juggling itinerary, food, routes, translation, and budget hit flaky connectivity on the road, while raw LLM outputs break rigid frontend UI shapes.',
      rejectedTradeOff:
        'Rejected a single monolithic prompt and online-only state in favor of a 6-agent Gemini orchestrator behind Zod ItinerarySchema validation and Dexie IndexedDB offline storage; traded slightly slower initial planning for crash-free rendering on the road.',
      changeNext:
        'Stream itinerary days progressively into skeleton cards instead of waiting for full multi-agent completion, and plot per-day route geometry.',
    },
    highlights: [
      'Coordinates User Context, Itinerary Planner, Food Expert, Translation, Guide Matcher, and Safety Advisor.',
      'Validates LLM JSON against ItinerarySchema (Zod) with compact-prompt retries and safe fallback defaults.',
      'Persists trips in Dexie (SmartTourDB) so travelers read plans, map pins, and budgets without signal.',
    ],
    stack: ['Next.js 16', 'React 19', 'JavaScript', 'Tailwind CSS', 'Google Gemini API', 'Zod', 'Dexie'],
    links: {
      live: 'https://smarttour-test.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/smartTour',
    },
    caseStudy: {
      demoNote:
        'Use the "Use Demo Evaluator Credentials" button on /login for instant access to the 6-agent workspace.',
      architectureCode: `// Zod schema guard & Dexie store (lib/validation.js & lib/db.js)
export const ItinerarySchema = z.object({
  destination: z.string(),
  duration: z.number().int(),
  itinerary: z.object({
    days: z.array(DaySchema),
    totalEstimatedCost: z.string().default('N/A'),
    transportTips: z.string().default('Use registered transit or cabs.'),
  }),
});`,
      notes: [
        'Sequential request queue with 1.5s rate pacing plus model fallback (gemini-2.5-flash → 2.0-flash → 2.0-flash-lite).',
        'Integrates /api/agent/*, /api/places, /api/hotels, /api/restaurants, /api/weather, and /api/directions.',
        'Pairs multi-day itineraries with a client-side trip expense tracker and 16+ language translator.',
      ],
    },
  },
  {
    id: 'smart-incentive-calculator',
    stopNumber: '03',
    shortTitle: 'Smart Incentive',
    pillLabel: '03 · Slabs',
    title: 'Smart Incentive Calculator',
    subtitle: 'Automotive Dealership Commission & Slab Engine (Nippon Toyota Demo Data)',
    kind: 'Product Concept · Full-Stack FinOps',
    oneLiner: 'Turns complex retroactive dealership commission brackets into transparent, overlap-free payouts.',
    verifiedProof:
      'Independent product concept modeled on dealership workflows: server-side Prisma slab validation + retroactive tier engine (calc.ts).',
    domain: 'nippy-toyota-app.vercel.app',
    preview: 'previews/smart-incentive.webp',
    thumb: 'previews/thumbs/smart-incentive.webp',
    previewAlt:
      'Smart Incentive Calculator dynamic tier configuration showing sequential slabs seeded with Nippon Toyota demo data',
    designThinking: {
      userConstraint:
        'Dealership admins and sales reps needed transparent payout math where crossing a monthly unit threshold unlocks a higher retroactive flat per-car rate (quantity × tier.incentivePerCar), without overlapping slab edits.',
      rejectedTradeOff:
        'Built as an independent product concept with demo data; rejected hardcoded frontend brackets in favor of a PostgreSQL + Prisma configurable slab engine with sequential range guards; traded stricter admin setup rules for zero redeploys when monthly targets change.',
      changeNext:
        'Add a live “Next Tier Nudge” showing exact remaining units and the retroactive payout jump so sales reps see daily milestone value.',
    },
    highlights: [
      'Independent full-stack concept using seeded Nippon Toyota dealership demo fixtures (not client employment).',
      'Honors src/lib/calc.ts retroactive tier math: reaching 4, 8, or 13 cars upgrades the per-car payout across every unit sold.',
      'Admin console adds gap/overlap slab blocking, approval locks, Recharts analytics, jsPDF statements, and SlabHistoryLog snapshots.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Recharts', 'jsPDF', 'Vitest'],
    links: {
      live: 'https://nippy-toyota-app.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/Smart-Incentive-Calculator',
    },
    caseStudy: {
      demoNote:
        'Independent product prototype with 1-click Quick Access for Admin (Rajesh Kumar) and Sales Officer (Anita Sharma) demo roles.',
      architectureCode: `// Retroactive flat-rate tier engine in src/lib/calc.ts
const currentTier = sortedSlabs.find(slab =>
  slab.maxUnits === null
    ? quantity >= slab.minUnits
    : quantity >= slab.minUnits && quantity <= slab.maxUnits
) || null;
const rate = currentTier ? currentTier.incentivePerCar : 0;
const totalIncentive = quantity * rate;`,
      notes: [
        'Seeded progressive dealership slabs in prisma/seed.ts: 1–3 (₹1,000), 4–7 (₹2,500), 8–12 (₹5,000), 13–20 (₹8,000), 21+ (₹12,000).',
        'Approved monthly submissions lock against edits with audit timestamps; PDF exports format sums as Rs. for viewer consistency.',
        'Core bracket calculation and validation rules are covered by Vitest unit specs.',
      ],
    },
  },
  {
    id: 'coastguard-ai',
    stopNumber: '04',
    shortTitle: 'CoastGuard AI',
    pillLabel: '04 · CoastGuard',
    title: 'CoastGuard AI',
    subtitle: 'Maritime Flood & Cyclone Early Warning Console',
    kind: '1st Place · Zyfer Hackathon',
    oneLiner: 'Fuses tide, rainfall, mangrove bioshield data, and local fishing reports into Kochi flood risk and shelter routes.',
    verifiedProof:
      'Zyfer National Hackathon winner: decoupled calculate_hybrid_risk() scoring + Haversine nearest-shelter evacuation timing.',
    domain: 'coastguard-by-krishna-kanhaiya.streamlit.app',
    preview: 'previews/coastguard-ai.webp',
    thumb: 'previews/thumbs/coastguard-ai.webp',
    previewAlt:
      'CoastGuard AI dashboard for Kochi coastal area showing hybrid risk scoring and shelter routing controls',
    designThinking: {
      userConstraint:
        'Coastal towns in Kerala needed hyperlocal flood warnings built within a tight hackathon clock, combining tide/rainfall sensors, mangrove damping, community warnings, and walking shelter routes.',
      rejectedTradeOff:
        'Rejected building a custom React + Mapbox UI from scratch during the hackathon in favor of Streamlit + Folium over pure Python scoring/routing modules (engine.py, routing.py); traded native mobile polish for a working end-to-end prototype shipped before deadline.',
      changeNext:
        'Wrap engine.py and routing.py behind FastAPI and build an offline-first mobile PWA shell for low-signal coastal warnings.',
    },
    highlights: [
      'Won 1st Place at Zyfer National Hackathon for practical coastal climate resilience in Kerala.',
      'Exact formula in engine.py weighs satellite baseline (0.3), sea/wind observations, tide, rainfall, minus capped mangrove buffering.',
      'routing.py computes Haversine nearest shelter distance and evacuation time at 1.2 m/s walking pace plus 5 min alert delay.',
    ],
    stack: ['Python', 'Streamlit', 'Folium', 'Plotly', 'Pandas', 'NumPy', 'Flask'],
    links: {
      live: 'https://coastguard-by-krishna-kanhaiya.streamlit.app/',
      github: 'https://github.com/KrishnaKanhaiya1/CoastGuardAI',
    },
    caseStudy: {
      demoNote:
        'Hosted on Streamlit Community Cloud; click "Yes, get this app back up!" once if the free container is sleeping.',
      architectureCode: `# Hybrid risk fusion formula in CoastGuardAI/engine.py
final_risk = (
    0.3  # baseline coastal morphology
    + indigenous_score  # sea state + wind observations
    + min((tide_level / 3.0) * 0.2, 0.2)
    + min((rainfall_mm / 500.0) * 0.15, 0.15)
    - min(mangrove_width / 100.0, 0.5)
)
return round(max(0.0, min(1.0, final_risk)), 2)`,
      notes: [
        'Risk thresholds in config.py classify <0.2 Safe, 0.2–0.39 Moderate, 0.4–0.69 High, and >=0.7 Critical.',
        'Separates coastal scoring (engine.py), config baselines (config.py), and Haversine shelter routing (routing.py).',
      ],
    },
  },
];

export const ECU_SYSTEM = {
  id: 'ecu-server',
  stopNumber: 'Detour',
  title: 'ECU Telemetry TCP Server',
  subtitle: 'Multithreaded C++ POSIX socket server & 16-byte binary protocol',
  oneLiner: 'Reassembles fragmented 16-byte binary telemetry streams across 8 fixed C++ worker threads with zero data races.',
  verifiedProof: '50 concurrent ECU clients · 50,000 binary packets · 0 data races verified under ThreadSanitizer.',
  designThinking: {
    userConstraint:
      'Raw TCP telemetry streams fragment unpredictably across recv() calls, demanding deterministic memory bounds and thread-safe concurrency.',
    rejectedTradeOff:
      'Rejected verbose HTTP/JSON and thread-per-connection spawning in favor of a packed 16-byte wire struct, read_exact() loop, and an 8-worker bounded queue (100 fds); traded human-readable text for predictable memory and zero TSan races.',
    changeNext:
      'Replace blocking worker sockets with non-blocking epoll/io_uring multiplexing and upgrade the 1-byte XOR check to CRC-16.',
  },
  metrics: [
    '8 fixed worker threads · bounded queue (100 fds)',
    '16-byte packed wire format · htons/htonl + XOR checksum',
    '50 concurrent ECU clients · 50,000 packets · 0 TSan races',
  ],
  stack: ['C++17', 'POSIX Sockets', 'Multithreading', 'Binary Wire Protocol', 'ThreadSanitizer'],
  github: 'https://github.com/KrishnaKanhaiya1/ecu-tcp-telemetry',
};

export const EXPERIENCES = [
  {
    company: 'Edu-Learning Spaze',
    role: 'Software Engineering Intern',
    duration: 'May 2026 – Present',
    scope: 'Full-Stack Product · Smart Textbook Platform',
    bullets: [
      'Shipped end-to-end full-stack product features for a Smart Textbook web platform using React, Next.js, REST APIs, and SQL.',
      'Owned the Study Plan module end-to-end, engineering backend CRUD APIs alongside an interactive frontend scheduling interface.',
      'Crafted a step-by-step interactive onboarding walkthrough with smooth animated transitions; introduced API mocking to unblock parallel frontend and backend iteration.',
      'Resolved server-side rendering (SSR) runtime errors caused by browser-only API access during server render, stabilizing initial page loads.',
    ],
  },
  {
    company: 'Infosys',
    role: 'Backend Developer Intern',
    duration: 'Sep 2025 – Nov 2025',
    scope: 'Backend Services & Python Data Pipelines',
    bullets: [
      'Built backend payload routing logic and a rule-based mapping layer to translate system categories into structured text responses.',
      'Automated large image dataset cleaning, organization, and directory partitioning workflows using Python file I/O scripts.',
    ],
  },
  {
    company: 'VaultofCodes',
    role: 'Web Development Intern',
    duration: 'Jun 2025 – Jul 2025',
    scope: 'Node.js, Express & MongoDB APIs',
    bullets: [
      'Engineered REST APIs with Node.js, Express.js, and MongoDB featuring schema validation and full CRUD workflows.',
      'Implemented modular routing, request middleware, and centralized error handling across backend endpoints.',
    ],
  },
];

export const DISTINCTIONS = [
  {
    label: 'Education',
    heading: 'B.Tech CSE · CUSAT, Kochi',
    detail: 'CGPA 8.938 / 10.0 · Expected May 2027',
  },
  {
    label: 'Hackathons',
    heading: 'Winner, Zyfer National Hackathon & HackAthena',
    detail: "Semi-Finalist, Google's The Big Code 2026",
  },
  {
    label: 'Algorithms & Awards',
    heading: 'Rank 2, IET India Scholarship Award 2026 (Semi-Final)',
    detail: 'Codeforces Specialist (Max 1422) · 500+ DSA problems solved',
    links: [
      { label: 'Codeforces', url: 'https://codeforces.com/profile/krishna_kanhaiya' },
      { label: 'LeetCode', url: 'https://leetcode.com/u/krishnakanhaiya/' },
    ],
  },
  {
    label: 'Scholastic Honors',
    heading: 'NTSE & INSPIRE Scholar (Govt. of India)',
    detail: 'Qualified PRMO (Top 1% nationally in Mathematics)',
  },
];

export const STACK_LAYERS = [
  {
    layer: 'Frontend & Craft',
    notes: 'Product UI, state & SSR',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI', 'SSR'],
  },
  {
    layer: 'Backend & APIs',
    notes: 'Contracts, safety & throughput',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Schema Validation', 'Middleware & Error Handling', 'FastAPI'],
  },
  {
    layer: 'Databases & AI',
    notes: 'Relational storage & structured LLMs',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL', 'Prisma ORM', 'LLM Integration (Gemini API)', 'Structured Outputs'],
  },
  {
    layer: 'Languages & Tooling',
    notes: 'Foundations, tests & deployment',
    items: ['TypeScript', 'JavaScript', 'C++', 'Python', 'Git / GitHub', 'Docker', 'Vitest', 'Linux'],
  },
];

export const META_CASE_STUDY = {
  stopNumber: '07',
  id: 'meta-design-study',
  title: 'Designing This Portfolio for a 60-Second Review',
  subtitle: 'Meta Case Study · Before & After Audit',
  lead: 'Treated this portfolio like a product shipped for a senior developer clicking from a LinkedIn DM: surface verified engineering logic immediately, keep Resume permanent, and remove raw legacy screenshot clutter.',
  improvements: [
    {
      area: 'Signal Over Screenshots',
      before: 'Large white Streamlit and dashboard dumps glared in Dark Mode and hid backend rigor.',
      after: 'Replaced raw dumps with 5 bespoke native widgets running exact repo logic (calc.ts, engine.py, tickets.ts, sla.ts, protocol.h).',
    },
    {
      area: '60-Second Evaluator Utility',
      before: 'Sequential full-page scroll only; Resume tucked inside the hero below-nav flow.',
      after: 'Added permanent Resume in header & footer, 60-Second Scan / Full toggle, and instant ⌘K jump palette.',
    },
    {
      area: 'Honest Chronology & Active Defaults',
      before: '409 logs stacked newest-first; SLA demo opened on Friday evening; hero copy read "Hover or focus" on mobile.',
      after: 'Ordered 409 log chronologically (t=0ms then t=+40ms), defaulted SLA to active Friday 16:30 IST, and fixed mobile touch affordances.',
    },
  ],
};
