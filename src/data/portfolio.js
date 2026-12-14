export const PROFILE = {
  name: 'Krishna Kanhaiya',
  shortMark: 'kk',
  role: 'Full-Stack Product Developer',
  location: 'Kochi, India',
  availability: 'Available for Freelance & Internship · Kochi, India',
  email: 'kanhaiya1krishna@gmail.com',
  github: 'https://github.com/KrishnaKanhaiya1',
  linkedin: 'https://www.linkedin.com/in/krishna-kanhaiya-124080295/',
  leetcode: 'https://leetcode.com/u/krishnakanhaiya/',
  codeforces: 'https://codeforces.com/profile/krishna_kanhaiya',
  resumeFile: 'resume.pdf',
  resumeDownloadName: 'Krishna_Kanhaiya_Resume_2026.pdf',
};

export const HERO_STATS = [
  { value: '4', label: 'Live Full-Stack & AI Products' },
  { value: '2×', label: 'Hackathon Winner' },
  { value: '1422', label: 'Codeforces Specialist · 500+ DSA' },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'arvo-frontdesk',
    title: 'Arvo Frontdesk',
    subtitle: 'Real-Time Support Ticketing & SLA Engine',
    category: 'Full-Stack SaaS',
    badge: 'SaaS · PostgreSQL + CAS',
    filterGroup: 'saas',
    preview: 'previews/arvo-frontdesk.webp',
    previewAlt: 'Arvo Frontdesk live operational SLA dashboard showing active queues, ARV-101 ticket view, and SLA timers',
    domain: 'arvo-frontdesk.vercel.app',
    pitch:
      'Replaces brittle support spreadsheets with a deterministic IST business-hours SLA engine, strict tenant/note boundaries, and optimistic concurrency control.',
    engineered: [
      'Engineered full-stack ticket workflows (Next.js/React, TypeScript, Express, Prisma, PostgreSQL) with atomic Compare-And-Swap versioning returning 409 Conflict on simultaneous agent updates.',
      'Built a deterministic IST (09:30–18:30 Mon–Fri) SLA calculation engine supporting priority escalation carryover, holiday exclusions, and automatic pause/resume clocks.',
      'Isolated internal team notes in a separate PostgreSQL table + role middleware, enforced immutable audit logs via DB triggers, and verified flows with Vitest tests.',
    ],
    stack: ['React 19', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Vitest'],
    links: {
      live: 'https://arvo-frontdesk.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/arvo-frontdesk',
    },
    caseStudy: {
      demoHint:
        'Live workspace includes 1-click Lead, Agent, and Client demo personas (Render API may take ~15s on first cold wake).',
      problem:
        'Support teams operating on shared spreadsheets suffered from simultaneous double-replies by agents, accidental leakage of internal staff notes to customers, and inconsistent SLA breach calculations across weekends and holidays.',
      productCraft:
        'Designed a keyboard-first split-pane triage console with real-time SLA urgency sorting, visual SLA progress bars, a mistake-proof amber-highlighted Internal Note composer, and 1-click demo persona switching for instant evaluation.',
      architecture: [
        'Atomic Compare-And-Swap (`version` increment in `updateMany`) eliminates race conditions during concurrent ticket claims and status transitions.',
        'Physical `internal_notes` table isolation paired with `requireAgentRole` guarantees zero leakage on customer API routes.',
        'PostgreSQL `prevent_audit_log_modification` trigger blocks `UPDATE` and `DELETE` on audit history at the database engine level.',
        'Vercel edge rewrites (`/api/:path*` → Render API) keep authentication cookies strictly same-origin.',
      ],
    },
  },
  {
    id: 'smarttour',
    title: 'SmartTour',
    subtitle: 'Autonomous Multi-Agent AI Travel Planner',
    category: 'Consumer AI Product',
    badge: 'AI Product · 6 Sub-Agents',
    filterGroup: 'ai',
    preview: 'previews/smarttour.webp',
    previewAlt: 'SmartTour multi-agent travel companion dashboard displaying AI Journey Planner, Food Expert, Translator, and Emergency Hub',
    domain: 'smarttour-test.vercel.app',
    pitch:
      'Consumer AI travel product that generates structured day-by-day itineraries, culinary picks, translation across 16+ languages, and safety advisories in one workspace.',
    engineered: [
      'Orchestrated specialized sub-agents in Next.js 16 & React via Google Gemini API, enforcing Zod output schemas and fallback handling to eliminate malformed UI states.',
      'Integrated external REST APIs for places, hotels, restaurants, weather, and routing alongside a client-side budget tracker.',
      'Built offline-first trip persistence using Dexie (IndexedDB) so saved itineraries stay accessible even without network connectivity.',
    ],
    stack: ['Next.js 16', 'React 19', 'JavaScript', 'Tailwind CSS', 'Gemini API', 'Zod', 'Dexie'],
    links: {
      live: 'https://smarttour-test.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/smartTour',
    },
    caseStudy: {
      demoHint:
        'Click "Use Demo Evaluator Credentials" on the login screen for instant access to the 6-agent travel workspace.',
      problem:
        'Travelers stitch together separate apps for itineraries, food spots, routing, weather, translation, and budgeting—and raw LLM outputs frequently break rigid UI components.',
      productCraft:
        'Crafted a unified dark-glass travel concierge with instant trip parameter sliders (budget, duration, mood, companion type), 16+ language translation, quick-access emergency SOS, and offline saved trips.',
      architecture: [
        'Master orchestrator coordinates parallel sub-agent generation for itinerary, food, safety, translation, and local guides.',
        'Strict Zod validation + defensive fallback normalization guarantees renderable JSON schedules from LLM responses.',
        'Dexie IndexedDB layer persists generated itineraries and budget logs locally in the browser.',
      ],
    },
  },
  {
    id: 'smart-incentive-calculator',
    title: 'Smart Incentive Calculator',
    subtitle: 'Nippon Toyota — Payroll & Commission Engine',
    category: 'Full-Stack SaaS',
    badge: 'FinOps · Next.js + Prisma',
    filterGroup: 'saas',
    preview: 'previews/smart-incentive.webp',
    previewAlt: 'Nippon Toyota Admin Configuration analytics dashboard showing gross vehicles sold, total incentive outlay, and sales officer leaderboard',
    domain: 'nippy-toyota-app.vercel.app',
    pitch:
      'Automates multi-tier dealership sales incentive and payroll calculations with dynamic admin slab rules, live officer payout estimators, and audit-locked approvals.',
    engineered: [
      'Built dual-role Next.js 16 & TypeScript portals backed by PostgreSQL + Prisma for admin slab configuration, monthly log verification, and officer sales logging.',
      'Engineered a continuous, gap-free dynamic tier configurator with real-time overlap validation, Gemini AI slab suggestions, and snapshot history logs.',
      'Implemented live payout projection sliders, Recharts executive analytics, and print-ready PDF commission statements via jsPDF.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind v4', 'Recharts', 'jsPDF', 'Vitest'],
    links: {
      live: 'https://nippy-toyota-app.vercel.app/',
      github: 'https://github.com/KrishnaKanhaiya1/Smart-Incentive-Calculator',
    },
    caseStudy: {
      demoHint:
        'Use the "Quick Access" cards on the landing page to explore either the Admin Configuration Panel (Rajesh Kumar) or Sales Officer Portal (Anita Sharma).',
      problem:
        'Dealership sales commissions across tiered unit slabs were tracked manually, leading to overlapping bracket definitions, delayed payout visibility for sales officers, and unverified monthly edits.',
      productCraft:
        'Built tactile +/- volume steppers, radial target milestone rings, an interactive earnings simulator, and instant PDF payout statements—paired with an executive admin console.',
      architecture: [
        'Prisma PostgreSQL schema models `CarModel`, `IncentiveSlab`, `SalesLog` (unique per user/model/month/year), and immutable `SlabHistoryLog` snapshots.',
        'Server-side sequential slab validation blocks gaps or overlaps before persisting commission changes.',
        'Vitest test suite verifies core incentive calculation and slab boundary logic.',
      ],
    },
  },
  {
    id: 'coastguard-ai',
    title: 'CoastGuard AI',
    subtitle: 'Maritime Hazard & Early Warning System',
    category: 'AI & Geospatial',
    badge: 'Zyfer Hackathon Winner',
    filterGroup: 'ai',
    preview: 'previews/coastguard-ai.webp',
    previewAlt: 'CoastGuard AI live Streamlit dashboard showing Kochi coastal flood risk assessment, bioshield protection, and environmental controls',
    domain: 'coastguard-by-krishna-kanhaiya.streamlit.app',
    pitch:
      'Winner of Zyfer National Hackathon — fuses satellite geospatial indicators with crowdsourced indigenous coastal observations for hyperlocal flood and cyclone risk alerts.',
    engineered: [
      'Combined satellite environmental inputs (sea surface trends, mangrove bioshield width, tide & rainfall telemetry) into a transparent multi-factor risk scoring engine.',
      'Built interactive Folium flood-zone maps, cyclone tracking views, community observation reporting, and shelter evacuation routing.',
      'Engineered modular Python data-fusion, vessel alerting, and validation services deployed to Streamlit Cloud.',
    ],
    stack: ['Python', 'Streamlit', 'Folium', 'Plotly', 'Pandas', 'NumPy', 'Flask'],
    links: {
      live: 'https://coastguard-by-krishna-kanhaiya.streamlit.app/',
      github: 'https://github.com/KrishnaKanhaiya1/CoastGuardAI',
    },
    caseStudy: {
      demoHint:
        'Hosted on Streamlit Community Cloud; if sleeping after inactivity, click the single "Yes, get this app back up!" button to launch the live Kochi coastal dashboard.',
      problem:
        'Macro regional cyclone alerts miss hyperlocal coastal vulnerabilities and ignore ground-level sea behavior observations from local fishing communities.',
      productCraft:
        'Designed an accessible multi-tab early warning console (defaulting to Kochi coastal baselines) with real-time risk score gauges, interactive hazard sliders, and clear shelter evacuation guidance.',
      architecture: [
        'Modular Python engine (`engine.py`, `satellite_intelligence.py`, `community_reports.py`, `cyclone.py`, `routing.py`) isolates geospatial scoring from UI rendering.',
        'Bioshield protection factor weights mangrove buffer width alongside barometric pressure, tide, and rainfall deltas.',
        'Validated risk models under hackathon judging to win 1st place at Zyfer National Hackathon.',
      ],
    },
  },
];

export const ENGINEERING_DEPTH = {
  title: 'ECU Telemetry TCP Server',
  tag: 'Engineering Depth · Systems & Concurrency',
  summary:
    'Multithreaded C++ POSIX socket server ingesting simulated automotive ECU telemetry over a custom 16-byte binary wire protocol with zero ThreadSanitizer data races under 50,000 packets.',
  highlights: [
    '8-worker thread pool fed by a bounded mutex + condition-variable connection queue',
    'Custom 16-byte binary frame (network byte order + XOR checksum) with partial-TCP read_exact() loop',
    'Load-tested with 50 concurrent ECU clients splitting packets across send() calls; TSan clean',
  ],
  stack: ['C++17', 'POSIX Sockets', 'Multithreading', 'Binary Protocol', 'ThreadSanitizer'],
  github: 'https://github.com/KrishnaKanhaiya1/ecu-tcp-telemetry',
};

export const EXPERIENCES = [
  {
    role: 'Software Engineering Intern',
    company: 'Edu-Learning Spaze',
    duration: 'May 2026 – Present',
    type: 'Full-Stack Product',
    bullets: [
      'Shipped end-to-end full-stack product features for a Smart Textbook web platform using React, Next.js, REST APIs, and SQL.',
      'Owned the Study Plan module end-to-end, engineering backend CRUD APIs alongside an interactive frontend scheduling interface.',
      'Crafted a step-by-step interactive onboarding walkthrough with smooth animated transitions; introduced API mocking to unblock parallel frontend and backend iteration.',
      'Resolved server-side rendering (SSR) runtime errors caused by browser-only API access during server render, stabilizing initial page loads.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Infosys',
    duration: 'Sep 2025 – Nov 2025',
    type: 'Backend & Data Pipelines',
    bullets: [
      'Built backend payload routing logic and a rule-based mapping layer to translate system categories into structured text responses.',
      'Automated large image dataset cleaning, organization, and directory partitioning workflows using Python file I/O scripts.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'VaultofCodes',
    duration: 'Jun 2025 – Jul 2025',
    type: 'Backend APIs',
    bullets: [
      'Engineered REST APIs with Node.js, Express.js, and MongoDB featuring schema validation and full CRUD workflows.',
      'Implemented modular routing, request middleware, and centralized error handling across backend endpoints.',
    ],
  },
];

export const CREDENTIALS = [
  {
    label: 'Education',
    title: 'B.Tech CSE · CUSAT, Kochi',
    detail: 'CGPA 8.938 / 10.0 · Expected May 2027',
  },
  {
    label: 'Hackathons',
    title: '2× Winner · Zyfer & HackAthena',
    detail: "Semi-Finalist, Google's The Big Code 2026",
  },
  {
    label: 'Engineering & DSA',
    title: 'Codeforces Specialist (Max 1422)',
    detail: 'Rank 2, IET India Scholarship 2026 (Semi-Final) · 500+ DSA solved',
    links: [
      { label: 'Codeforces', url: 'https://codeforces.com/profile/krishna_kanhaiya' },
      { label: 'LeetCode', url: 'https://leetcode.com/u/krishnakanhaiya/' },
    ],
  },
  {
    label: 'Scholastic Honors',
    title: 'NTSE & INSPIRE Scholar',
    detail: 'PRMO Qualified (Top 1% nationally in Mathematics)',
  },
];

export const STACK_LAYERS = [
  {
    layer: 'Frontend & Craft',
    subtitle: 'Product UI, state & SSR',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Responsive UI', 'SSR'],
  },
  {
    layer: 'Backend & APIs',
    subtitle: 'Services, contracts & safety',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Schema Validation', 'Middleware', 'Error Handling', 'FastAPI'],
  },
  {
    layer: 'Databases & AI',
    subtitle: 'Persistence & LLM workflows',
    items: ['PostgreSQL', 'Prisma ORM', 'MongoDB', 'MySQL', 'SQL', 'Gemini API', 'Structured Outputs'],
  },
  {
    layer: 'Languages & Tooling',
    subtitle: 'Foundations, testing & infra',
    items: ['TypeScript', 'JavaScript', 'C++', 'Python', 'Git / GitHub', 'Docker', 'Vitest', 'Linux'],
  },
];
