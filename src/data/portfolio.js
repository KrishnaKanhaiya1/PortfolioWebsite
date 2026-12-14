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
    title: 'Arvo Frontdesk',
    subtitle: 'Real-Time Support & Deterministic SLA Engine',
    kind: 'Full-Stack SaaS',
    domain: 'arvo-frontdesk.vercel.app',
    preview: 'previews/arvo-frontdesk.webp',
    thumb: 'previews/thumbs/arvo-frontdesk.webp',
    previewAlt:
      'Arvo Frontdesk workspace showing operational ticket queues, ARV-101 thread, internal note isolation, and IST SLA metrics',
    problem:
      'Support teams using shared spreadsheets hit double-replies on the same ticket, leaked internal staff notes to customers, and miscalculated SLA deadlines across weekends and holidays.',
    built:
      'Built a full-stack React 19, TypeScript, Express, Prisma, and PostgreSQL workspace with atomic Compare-And-Swap ticket versioning, a deterministic Mon–Fri 09:30–18:30 IST SLA engine, physically isolated internal notes, and database-trigger immutable audit logs.',
    highlights: [
      'Conditional updateMany({ id, version }) throws 409 Conflict (VERSION_MISMATCH) on concurrent claims or replies.',
      'SLA engine excludes weekends and 21 gazetted holidays, pauses while waiting on customer, and carries elapsed minutes across escalations.',
      'Vercel edge rewrites (/api/* → Render API) enforce same-origin cookies across frontend and PostgreSQL backend.',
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
        'Verified concurrency and SLA edge cases with automated Vitest suites.',
      ],
    },
    layoutVariant: 'split-right',
  },
  {
    id: 'smarttour',
    stopNumber: '02',
    shortTitle: 'SmartTour',
    title: 'SmartTour',
    subtitle: 'Multi-Agent AI Travel Companion',
    kind: 'Travel & Consumer AI',
    domain: 'smarttour-test.vercel.app',
    preview: 'previews/smarttour.webp',
    thumb: 'previews/thumbs/smarttour.webp',
    previewAlt:
      'SmartTour dashboard displaying 6 active AI agents, smart itinerary planner, food expert, 16+ language translator, and emergency hub',
    problem:
      'Travelers bounce between separate tools for itineraries, dining, routes, weather, translation, and budgeting—and raw LLM responses frequently break strict frontend UI shapes.',
    built:
      'Built a Next.js 16 and React consumer travel app orchestrating 6 specialized AI agents over Google Gemini with multi-key rotation, model fallback, strict Zod schema validation, external REST APIs, and Dexie IndexedDB offline trip storage.',
    highlights: [
      'Coordinates User Context, Itinerary Planner, Food Expert, Translation Agent, Guide Matcher, and Safety Advisor.',
      'Validates LLM outputs against ItinerarySchema (Zod) with retry-with-compactness and safe fallback handling.',
      'Persists itineraries and budget expenses locally in Dexie (IndexedDB) for offline access while traveling.',
    ],
    stack: ['Next.js 16', 'React 19', 'JavaScript', 'Tailwind CSS', 'Google Gemini API', 'Zod', 'Dexie'],
    links: {
      live: 'https://smarttour-test.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/smartTour',
    },
    caseStudy: {
      demoNote:
        'Use the "Use Demo Evaluator Credentials" button on the login view for immediate access to the 6-agent workspace.',
      architectureCode: `// Zod enforcement in smarttour-test/lib/validation.js
export const ItinerarySchema = z.object({
  destination: z.string(),
  duration: z.number().int(),
  itinerary: z.object({
    days: z.array(DaySchema),
    totalEstimatedCost: z.string().default('N/A'),
    transportTips: z.string().default('Use public transport or registered cabs.'),
  }),
});`,
      notes: [
        'Sequential request queue with 1.5s rate pacing plus parallel key racing and model fallback (gemini-2.5-flash → 2.0-flash → 2.0-flash-lite).',
        'Integrates /api/agent/*, /api/places, /api/hotels, /api/restaurants, /api/weather, and /api/directions.',
        'Pairs itinerary generation with a client-side trip expense parser and 16+ language translator.',
      ],
    },
    layoutVariant: 'wide-left',
  },
  {
    id: 'smart-incentive-calculator',
    stopNumber: '03',
    shortTitle: 'Smart Incentive',
    title: 'Smart Incentive Calculator',
    subtitle: 'Nippon Toyota — Dealership Payroll & Slab Engine',
    kind: 'Full-Stack FinOps',
    domain: 'nippy-toyota-app.vercel.app',
    preview: 'previews/smart-incentive.webp',
    thumb: 'previews/thumbs/smart-incentive.webp',
    previewAlt:
      'Nippon Toyota Dynamic Tier Configuration Engine showing continuous commission brackets from 1–3 units up to 13–20 units',
    problem:
      'Dealership sales commissions across tiered unit slabs were reconciled manually in spreadsheets, causing overlapping bracket rules, slow payout visibility, and unverified monthly edits.',
    built:
      'Developed a dual-portal Next.js 16, TypeScript, Prisma, and PostgreSQL application for configuring gap-free commission slabs, logging monthly vehicle volumes, approving payouts, and generating PDF statements.',
    highlights: [
      'Real-time sequential slab validation blocks gaps or overlaps before persisting commission updates to PostgreSQL.',
      'Sales Officer workspace pairs +/- unit steppers, radial milestone target rings, earnings simulator, and jsPDF statement export.',
      'Admin console adds Recharts analytics, model draft/live toggles, Gemini AI slab suggestions, and immutable SlabHistoryLog snapshots.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Recharts', 'jsPDF', 'Vitest'],
    links: {
      live: 'https://nippy-toyota-app.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/Smart-Incentive-Calculator',
    },
    caseStudy: {
      demoNote:
        'Landing page provides Quick Access buttons to open either Rajesh Kumar (Admin) or Anita Sharma (Sales Officer).',
      architectureCode: `// Relational uniqueness & snapshot audit in prisma/schema.prisma
model SalesLog {
  id         String @id @default(uuid())
  userId     String
  carModelId String
  quantity   Int
  month      Int
  year       Int
  @@unique([userId, carModelId, month, year])
}`,
      notes: [
        'All PDF statements format currency in standard Rs. notation to avoid font glyph issues across PDF viewers.',
        'Approved monthly submissions lock against further edits with verification timestamps.',
        'Core tier calculation logic is covered by automated Vitest unit tests.',
      ],
    },
    layoutVariant: 'editorial-band',
  },
  {
    id: 'coastguard-ai',
    stopNumber: '04',
    shortTitle: 'CoastGuard AI',
    title: 'CoastGuard AI',
    subtitle: 'Maritime Flood & Cyclone Early Warning System',
    kind: 'Zyfer Hackathon Winner',
    domain: 'coastguard-by-krishna-kanhaiya.streamlit.app',
    preview: 'previews/coastguard-ai.webp',
    thumb: 'previews/thumbs/coastguard-ai.webp',
    previewAlt:
      'CoastGuard AI dashboard for Kochi coastal area showing risk score, mangrove bioshield protection, and flood alerting controls',
    problem:
      'Regional weather advisories lack street-level coastal risk nuance and omit ground observations from local fishing communities and mangrove bioshield conditions.',
    built:
      'Built a Python and Streamlit early warning console that fuses satellite environmental indicators, tide/rainfall inputs, mangrove width, and crowdsourced community reports into hyperlocal risk scores and evacuation routes.',
    highlights: [
      'Won 1st Place at Zyfer National Hackathon for practical coastal climate resilience.',
      'Separates geospatial scoring, cyclone tracking, community verification, and shelter routing into modular Python modules.',
      'Includes interactive Folium flood-zone maps and configurable Kochi coastal baselines.',
    ],
    stack: ['Python', 'Streamlit', 'Folium', 'Plotly', 'Pandas', 'NumPy', 'Flask'],
    links: {
      live: 'https://coastguard-by-krishna-kanhaiya.streamlit.app/',
      github: 'https://github.com/KrishnaKanhaiya1/CoastGuardAI',
    },
    caseStudy: {
      demoNote:
        'Hosted on Streamlit Community Cloud; if inactive, click "Yes, get this app back up!" once to wake the container.',
      architectureCode: `# Modular hazard fusion services in CoastGuardAI
# engine.py + satellite_intelligence.py + community_reports.py + routing.py
risk_score = clamp(
    satellite_base + tide_effect + rainfall_effect - bioshield_protection,
    0.0, 1.0
)`,
      notes: [
        'Models mangrove bioshield width as a protective damping factor alongside sea state, wind speed, tide, and rainfall.',
        'Combines quantitative coastal morphology with verified community wave/surge submissions.',
      ],
    },
    layoutVariant: 'split-left',
  },
];

export const ECU_SYSTEM = {
  id: 'ecu-server',
  stopNumber: 'Detour',
  title: 'ECU Telemetry TCP Server',
  subtitle: 'Multithreaded C++ POSIX socket server & 16-byte binary protocol',
  summary:
    'Built outside web apps to sharpen systems fundamentals: an 8-worker thread pool with a bounded mutex + condition-variable queue that reassembles fragmented TCP streams and validates every 16-byte frame with zero data races under ThreadSanitizer.',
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
