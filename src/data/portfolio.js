export const PROFILE = {
  name: 'Krishna Kanhaiya',
  role: 'Full-Stack Product Engineer',
  location: 'Kochi, India',
  education: 'B.Tech CSE · CUSAT Kochi (8.938 CGPA · Expected May 2027)',
  email: 'kanhaiya1krishna@gmail.com',
  github: 'https://github.com/KrishnaKanhaiya1',
  linkedin: 'https://www.linkedin.com/in/krishna-kanhaiya-124080295/',
  leetcode: 'https://leetcode.com/u/krishnakanhaiya/',
  codeforces: 'https://codeforces.com/profile/krishna_kanhaiya',
  resumeFile: 'resume.pdf',
};

export const PROJECTS = [
  {
    id: 'arvo-frontdesk',
    index: '01',
    name: 'Arvo Frontdesk',
    category: 'SaaS · Full-Stack',
    tagline: 'Collision-free support queues and deterministic IST SLA tracking.',
    summary:
      'Support workspace built with React 19, TypeScript, Express, Prisma, and PostgreSQL featuring optimistic Compare-And-Swap ticket versioning, private internal notes, and Mon–Fri 09:30–18:30 IST SLA pauses.',
    stack: ['React 19', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Vitest'],
    liveUrl: 'https://arvo-frontdesk.vercel.app/',
    githubUrl: 'https://github.com/KrishnaKanhaiya1/arvo-frontdesk',
    lenses: ['product', 'systems'],
    userFriction:
      'Two support agents open the same billing ticket and risk sending conflicting customer replies.',
    designDecision:
      'Version-checked ticket locking paired with calm duplicate warnings and Mon–Fri IST SLA pauses.',
    keyTradeOff:
      'Chose optimistic versioning over database locks; rare stale tabs simply refresh before replying.',
    userConstraint:
      'Support teams sharing live queues need collision-free ticket claims, isolated staff notes, and deterministic Mon–Fri 09:30–18:30 IST SLAs across 21 holidays.',
    rejectedTradeOff:
      'Rejected pessimistic row locking (SELECT FOR UPDATE) for optimistic Compare-And-Swap versioning (updateMany returning 409 VERSION_MISMATCH); traded occasional stale-tab retry for zero long-held DB locks and strict same-origin cookies via /api/* Vercel rewrites.',
    nextChange:
      'Add lightweight SSE/WebSocket presence indicators so agents see active replies before triggering a 409 conflict.',
    architectureCode: `const updateRes = await tx.ticket.updateMany({
  where: { id: ticket.id, version: body.version },
  data: { assigneeId: targetAssigneeId, status: 'ASSIGNED', version: { increment: 1 } }
});
if (updateRes.count !== 1) throw new AppError(409, 'VERSION_MISMATCH', 'Stale snapshot.');`,
  },
  {
    id: 'smarttour',
    index: '02',
    name: 'SmartTour',
    category: 'Travel · AI',
    tagline: 'Multi-day trip itineraries that validate AI shapes and work offline.',
    summary:
      'Next.js 16 and React travel companion coordinating 6 Gemini sub-agents behind strict Zod ItinerarySchema checks, external OpenStreetMap/weather APIs, and Dexie IndexedDB local trip persistence.',
    stack: ['Next.js 16', 'React 19', 'JavaScript', 'Tailwind CSS', 'Gemini API', 'Zod', 'Dexie'],
    liveUrl: 'https://smarttour-test.vercel.app/',
    githubUrl: 'https://github.com/KrishnaKanhaiya1/smartTour',
    lenses: ['product'],
    userFriction:
      'Mountain routes drop cellular connectivity while unpredictable AI responses break mobile screens.',
    designDecision:
      'Six coordinated AI helpers behind strict schema validation and instant local IndexedDB caching.',
    keyTradeOff:
      'Accepted slightly slower initial trip generation for crash-proof offline rendering on the road.',
    userConstraint:
      'Travelers hit unstable mobile data on the road while raw LLM JSON often breaks rigid frontend layouts.',
    rejectedTradeOff:
      'Rejected monolithic prompts and online-only state for a 6-agent Gemini orchestrator guarded by Zod schemas with compact fallback retries and local Dexie storage; traded slower initial generation for crash-proof rendering without connectivity.',
    nextChange:
      'Stream itinerary days progressively into skeleton rows instead of waiting for full multi-agent completion.',
    architectureCode: `export const ItinerarySchema = z.object({
  destination: z.string(),
  duration: z.number().int(),
  itinerary: z.object({ days: z.array(DaySchema), totalEstimatedCost: z.string().default('N/A') })
});`,
  },
  {
    id: 'smart-incentive-calculator',
    index: '03',
    name: 'Smart Incentive Calculator',
    category: 'FinOps · Product Concept',
    tagline: 'Retroactive dealership commission brackets with overlap-free admin rules.',
    summary:
      'Independent full-stack product build modeled after automotive dealership commission workflows (with seeded Nippon Toyota demo data), Next.js 16, PostgreSQL, Prisma, sequential slab checks, and PDF statement export.',
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Recharts', 'jsPDF', 'Vitest'],
    liveUrl: 'https://nippy-toyota-app.vercel.app/',
    githubUrl: 'https://github.com/KrishnaKanhaiya1/Smart-Incentive-Calculator',
    lenses: ['product', 'systems'],
    userFriction:
      'Sales teams struggled to track retroactive payout jumps across changing monthly commission brackets.',
    designDecision:
      'Built dynamic commission slabs with sequential overlap checks and one-click PDF statements.',
    keyTradeOff:
      'Enforced strict admin bracket validation so dealership targets update safely without redeploys.',
    userConstraint:
      'Dealership teams needed transparent retroactive commission payouts (quantity × tier.incentivePerCar) without overlapping bracket rules or manual spreadsheet reconciliation.',
    rejectedTradeOff:
      'Built as an independent product concept with demo data; rejected hardcoded frontend brackets in favor of server-validated PostgreSQL slabs and approval locks, accepting stricter setup rules so commission targets update without redeploys.',
    nextChange:
      'Surface a “Next Tier Nudge” showing exact units left and rupee payout jump to unlock the next retroactive bracket.',
    architectureCode: `const currentTier = sortedSlabs.find(s =>
  s.maxUnits === null ? qty >= s.minUnits : qty >= s.minUnits && qty <= s.maxUnits
) || null;
const totalIncentive = qty * (currentTier ? currentTier.incentivePerCar : 0);`,
  },
  {
    id: 'coastguard-ai',
    index: '04',
    name: 'CoastGuard AI',
    category: 'Climate · 1st Place Hackathon',
    tagline: 'Kochi flood risk scoring and nearest-shelter walking routes.',
    summary:
      '1st Place winner at Zyfer National Hackathon fusing satellite baselines, sea/wind warnings, tide, rainfall, mangrove bioshield damping, and Haversine shelter evacuation timing in modular Python.',
    stack: ['Python', 'Streamlit', 'Folium', 'Plotly', 'Pandas', 'NumPy', 'Flask'],
    liveUrl: 'https://coastguard-by-krishna-kanhaiya.streamlit.app/',
    githubUrl: 'https://github.com/KrishnaKanhaiya1/CoastGuardAI',
    lenses: ['product'],
    userFriction:
      'Coastal Kerala wards lacked local surge warnings combining mangrove damping with walking shelter ETAs.',
    designDecision:
      'Coupled tide, rainfall, and mangrove bioshield models with shortest-path Haversine shelter routing.',
    keyTradeOff:
      'Used Streamlit over modular Python engines to deliver a complete prototype during the hackathon.',
    userConstraint:
      'Coastal Kerala wards needed hyperlocal flood warnings built inside a hackathon timeline combining mangrove width, tide, rainfall, and evacuation walking times.',
    rejectedTradeOff:
      'Rejected building a custom React + Mapbox shell from scratch during the hackathon in favor of Streamlit + Folium over clean decoupled Python risk/routing modules (engine.py, routing.py); traded bespoke UI craft for an accurate working prototype delivered on time.',
    nextChange:
      'Expose engine.py and routing.py behind FastAPI paired with an offline-capable mobile PWA for weak coastal networks.',
    architectureCode: `final_risk = (0.3 + indigenous_score
  + min((tide_level / 3.0) * 0.2, 0.2)
  + min((rainfall_mm / 500.0) * 0.15, 0.15)
  - min(mangrove_width / 100.0, 0.5))
return round(max(0.0, min(1.0, final_risk)), 2)`,
  },
  {
    id: 'ecu-server',
    index: '05',
    name: 'ECU Telemetry TCP Server',
    category: 'C++ · Systems',
    tagline: '16-byte split-TCP packet reassembly across 8 worker threads.',
    summary:
      'Multithreaded C++17 POSIX socket server reassembling fragmented telemetry packets via read_exact() across a bounded 100-fd mutex/condvar queue, verified with 50 clients, 50,000 packets, and 0 ThreadSanitizer races.',
    stack: ['C++17', 'POSIX Sockets', 'Multithreading', 'Binary Protocol', 'ThreadSanitizer'],
    liveUrl: null,
    githubUrl: 'https://github.com/KrishnaKanhaiya1/ecu-tcp-telemetry',
    lenses: ['systems'],
    userFriction:
      'Vehicle telemetry arrives in split TCP chunks that corrupt naive fixed-length socket reads.',
    designDecision:
      'Compact 16-byte binary framing with full stream reassembly, XOR verification, and 8-worker concurrency.',
    keyTradeOff:
      'Chose binary wire packing over readable JSON for minimal overhead and zero ThreadSanitizer races.',
    userConstraint:
      'Raw TCP telemetry splits unpredictably across recv() calls, demanding strict memory bounds and zero race conditions under concurrent clients.',
    rejectedTradeOff:
      'Rejected HTTP/JSON and thread-per-connection spawning for a packed 16-byte binary struct (htons/htonl + XOR checksum), read_exact(), and an 8-worker bounded pool; traded text readability for minimal wire overhead and zero TSan races.',
    nextChange:
      'Move blocking workers to epoll / io_uring multiplexing and upgrade the 1-byte XOR checksum to CRC-16.',
    architectureCode: `while (received < len) {
  ssize_t n = recv(fd, buf + received, len - received, 0);
  if (n <= 0) return false;
  received += n;
}
return compute_xor(&pkt) == pkt.checksum;`,
  },
];

export const EXPERIENCE = [
  {
    org: 'Edu-Learning Spaze',
    role: 'Software Engineering Intern',
    period: 'May 2026 – Present',
    context: 'Smart Textbook Web Platform · React, Next.js, REST APIs, SQL',
    bullets: [
      'Owned the Study Plan module end-to-end across SQL CRUD APIs and the interactive frontend scheduling interface.',
      'Crafted a step-by-step animated onboarding walkthrough and introduced API mocking to unblock parallel development.',
      'Eliminated SSR hydration/runtime crashes caused by browser-only API access during server rendering.',
    ],
  },
  {
    org: 'Infosys',
    role: 'Backend Developer Intern',
    period: 'Sep 2025 – Nov 2025',
    context: 'Backend Services & Python Data Pipelines',
    bullets: [
      'Built payload routing and a rule-based mapping layer translating system categories into structured responses.',
      'Automated large dataset cleaning and directory partitioning pipelines with Python file I/O scripts.',
    ],
  },
  {
    org: 'VaultofCodes',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Jul 2025',
    context: 'Frontend Components & Web Interfaces',
    bullets: [
      'Built responsive frontend components and web interfaces during a 2-month web development internship.',
    ],
  },
];

export const ACHIEVEMENTS = [
  { label: 'Hackathons', value: 'Winner, Zyfer National Hackathon & HackAthena · Semi-Finalist, Google The Big Code 2026' },
  { label: 'IET Scholarship', value: 'Rank 2, IET India Scholarship Award 2026 (Semi-Final)' },
  { label: 'Competitive Programming', value: 'Codeforces Specialist (Max 1422) · 500+ DSA problems solved' },
  { label: 'Academic Honors', value: 'NTSE & INSPIRE Scholar (Govt. of India) · Qualified PRMO (Top 1% nationally)' },
];

export const CAPABILITIES = [
  { group: 'Product & UI', items: 'React, Next.js, TypeScript, JavaScript, Responsive UI, Motion, SSR' },
  { group: 'Backend & Data', items: 'Node.js, Express, FastAPI, PostgreSQL, Prisma, MongoDB, MySQL, REST' },
  { group: 'AI & Validation', items: 'Google Gemini API, Multi-Agent Orchestration, Zod Schemas, Structured Outputs' },
  { group: 'Systems & Tooling', items: 'C++17, POSIX Sockets, Python, Docker, Git, Vitest, Linux' },
];
