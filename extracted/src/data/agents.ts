import type { AvatarTraits } from '../components/InkAvatar';

export interface AgentProfile {
  id: string;
  seat: string;
  name: string;
  role: string;
  shortDesc: string;
  fullDesc: string;
  /** Hand-drawn portrait (featured crew) */
  image?: string;
  /** Procedural ink portrait (roster agents) */
  avatar?: AvatarTraits;
  objectPosition?: string;
  imageScale?: number;
  capabilities: string[];
  samplePrompt: string;
  status: string;
  windowTint: string;
  department?: string;
  departmentId?: string;
  focus?: string;
  gate?: string;
  rating?: number;
  tasks?: number;
  keywords?: string;
}

export const AGENT_CREW: AgentProfile[] = [
  {
    id: 'researcher',
    seat: '01',
    name: 'Milo Park',
    role: 'Researcher',
    shortDesc: 'Synthesizes market intelligence, papers, and live web signals into structured briefs.',
    fullDesc:
      'Milo combs through technical whitepapers, filings, academic archives, and verified web sources to deliver citation-backed executive briefings in minutes.',
    image: '/images/agents/researcher.png',
    objectPosition: 'center 24%',
    imageScale: 1.06,
    capabilities: [
      'Deep competitive landscape audits',
      'Citation-backed literature synthesis',
      'Automated patent & regulatory tracking',
      'Structured JSON & Markdown dossier exports',
    ],
    samplePrompt: 'Compare Q1 edge-inference benchmarks across three open-weight models with source links.',
    status: 'On Duty',
    windowTint: '#F0ECE4',
  },
  {
    id: 'support',
    seat: '02',
    name: 'Clara Vance',
    role: 'Audio & Support Agent',
    shortDesc: 'Resolves voice and ticket queues around the clock with calm human precision.',
    fullDesc:
      'Clara handles real-time audio calls, triages complex customer escalations, drafts empathetic replies, and syncs resolution notes directly into your CRM.',
    image: '/images/agents/support.png',
    objectPosition: 'center 22%',
    imageScale: 1.06,
    capabilities: [
      'Sub-second voice transcription & triage',
      'Multi-language ticket drafting & routing',
      'CRM knowledge-base auto-enrichment',
      'Sentiment escalation alerts for leads',
    ],
    samplePrompt: 'Summarize today’s high-priority audio support calls and draft follow-up emails for tier-1 accounts.',
    status: 'On Duty',
    windowTint: '#E9EEF1',
  },
  {
    id: 'executive',
    seat: '03',
    name: 'Arthur Hale',
    role: 'Executive Assistant',
    shortDesc: 'Orchestrates calendars, board prep packets, travel logistics, and inbox priority.',
    fullDesc:
      'Arthur protects your focus hours by negotiating meeting windows, preparing crisp pre-read dossiers, tracking open commitments, and organizing executive travel.',
    image: '/images/agents/executive.png',
    objectPosition: 'center 20%',
    imageScale: 1.06,
    capabilities: [
      'Smart timezone-aware calendar defense',
      'Morning priority digest & action items',
      'Board deck briefing sheet generation',
      'Vendor & travel itinerary coordination',
    ],
    samplePrompt: 'Rebook Thursday’s product review to avoid conflicts and prepare a 5-bullet pre-read for attendees.',
    status: 'On Duty',
    windowTint: '#F3EFE8',
  },
  {
    id: 'developer',
    seat: '04',
    name: 'Devon Reid',
    role: 'Developer / Engineer',
    shortDesc: 'Ships reviewed PRs, refactors legacy modules, and automates full-stack test suites.',
    fullDesc:
      'Devon navigates complex repositories, writes clean typed code aligned with your conventions, reproduces elusive bugs, and validates builds before opening PRs.',
    image: '/images/agents/developer.png',
    objectPosition: 'center 20%',
    imageScale: 1.06,
    capabilities: [
      'End-to-end feature scaffolding & PRs',
      'Root-cause debugging & regression tests',
      'TypeScript & API contract migrations',
      'Automated code-review commentary',
    ],
    samplePrompt: 'Refactor the billing webhook handler to be idempotent and add full integration coverage.',
    status: 'On Duty',
    windowTint: '#ECEAE3',
  },
  {
    id: 'strategist',
    seat: '05',
    name: 'Nora Lind',
    role: 'Content Strategist',
    shortDesc: 'Crafts editorial narratives, launch messaging, and cohesive multi-channel campaigns.',
    fullDesc:
      'Nora preserves your distinct brand voice across essays, product changelogs, landing copy, and executive ghostwriting—free of generic filler.',
    image: '/images/agents/strategist.png',
    objectPosition: 'center 22%',
    imageScale: 1.08,
    capabilities: [
      'Brand voice calibration & style guides',
      'Long-form editorial & case study drafts',
      'Product launch narrative sequencing',
      'Channel-specific copy adaptation',
    ],
    samplePrompt: 'Turn our v3.4 engineering changelog into a clear founder memo and three concise launch announcements.',
    status: 'On Duty',
    windowTint: '#E9EEF1',
  },
  {
    id: 'analyst',
    seat: '06',
    name: 'Julian Cole',
    role: 'Data Analyst',
    shortDesc: 'Queries warehouses, surfaces revenue anomalies, and turns raw CSVs into clarity.',
    fullDesc:
      'Julian writes verified SQL, models cohort retention, runs statistical significance checks, and compiles sharp editorial charts for weekly leadership reviews.',
    image: '/images/agents/analyst.png',
    objectPosition: 'center 22%',
    imageScale: 1.06,
    capabilities: [
      'Natural-language to verified SQL queries',
      'Cohort retention & funnel diagnostics',
      'Automated anomaly & churn alerts',
      'Weekly KPI memo generation',
    ],
    samplePrompt: 'Break down net revenue retention by plan tier over the last 6 quarters and flag outliers.',
    status: 'On Duty',
    windowTint: '#F0ECE4',
  },
  {
    id: 'architect',
    seat: '07',
    name: 'Henrik Sol',
    role: 'Architect',
    shortDesc: 'Designs resilient cloud topologies, RFC specs, and scalable service boundaries.',
    fullDesc:
      'Henrik evaluates architectural trade-offs across latency, security, and cloud cost—drafting crisp engineering RFCs and migration roadmaps before code ships.',
    image: '/images/agents/architect.png',
    objectPosition: 'center 20%',
    imageScale: 1.06,
    capabilities: [
      'System RFC & ADR authoring',
      'Multi-region failover topology reviews',
      'Database sharding & indexing blueprints',
      'Zero-downtime migration sequencing',
    ],
    samplePrompt: 'Draft an RFC comparing event-driven vs synchronous ingestion for our telemetry pipeline.',
    status: 'On Duty',
    windowTint: '#ECEAE3',
  },
  {
    id: 'designer',
    seat: '08',
    name: 'Elena Mori',
    role: 'UX / UI Designer',
    shortDesc: 'Audits accessibility, tightens typographic hierarchy, and structures design tokens.',
    fullDesc:
      'Elena reviews live interfaces with an editorial eye—spotting friction flows, refining spacing rhythm, proposing accessible color contrast, and speccing component states.',
    image: '/images/agents/designer.png',
    objectPosition: 'center 24%',
    imageScale: 1.07,
    capabilities: [
      'WCAG contrast & accessibility audits',
      'Design token & Tailwind theme specs',
      'Micro-interaction & state flow mapping',
      'Typography & layout grid critiques',
    ],
    samplePrompt: 'Audit the onboarding modal flow for mobile touch targets and keyboard focus clarity.',
    status: 'On Duty',
    windowTint: '#E9EEF1',
  },
  {
    id: 'devops',
    seat: '09',
    name: 'Samir Patel',
    role: 'DevOps / Ops Agent',
    shortDesc: 'Keeps pipelines green, monitors uptime SLOs, and automates incident playbooks.',
    fullDesc:
      'Samir watches deployment telemetry, trims CI build times, manages secrets rotation alerts, and prepares calm post-mortem timelines when latency spikes.',
    image: '/images/agents/devops.png',
    objectPosition: 'center 20%',
    imageScale: 1.06,
    capabilities: [
      'CI/CD pipeline bottleneck elimination',
      'Kubernetes & cloud cost right-sizing',
      'Automated incident timeline synthesis',
      'Terraform & security drift detection',
    ],
    samplePrompt: 'Inspect our failed nightly deploy logs and propose a minimal patch to stabilize the runner.',
    status: 'On Duty',
    windowTint: '#F2EEE7',
  },
];
