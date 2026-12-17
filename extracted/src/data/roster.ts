import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  Bot,
  Boxes,
  Briefcase,
  Calculator,
  Code2,
  Compass,
  GraduationCap,
  Headphones,
  Megaphone,
  Microscope,
  PenTool,
  Scale,
  Server,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { AGENT_CREW, type AgentProfile } from './agents';
import type { AvatarTraits, HairStyle } from '../components/InkAvatar';

export interface Department {
  id: string;
  name: string;
  short: string;
  code: string;
  icon: LucideIcon;
  roles: string[];
  focuses: string[];
  blurb: string;
  long: string;
  capabilities: string[];
  prompts: string[];
  keywords: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'engineering',
    name: 'Engineering',
    short: 'Engineering',
    code: 'ENG',
    icon: Code2,
    roles: ['Frontend Engineer', 'Backend Engineer', 'Full-Stack Engineer', 'Mobile Engineer', 'Code Reviewer', 'QA Automation Engineer', 'Refactoring Specialist', 'API Integrator'],
    focuses: ['SaaS Platforms', 'Fintech', 'E-commerce', 'Healthcare', 'Logistics', 'EdTech', 'Gaming', 'Media', 'Travel'],
    blurb: 'Ships clean, reviewed, production-ready code for {focus} products.',
    long: 'Reads your repository conventions first, writes typed and tested code, and opens small PRs your team can actually review.',
    capabilities: ['Feature scaffolding with typed APIs', 'Root-cause debugging & regression tests', 'Pull-request reviews with inline fixes', 'Legacy refactors without behaviour drift', 'CI-ready unit & integration suites', 'Performance profiling & bundle trims'],
    prompts: ['Add saved carts to our {focus} checkout and cover it with integration tests.', 'Review this week’s PRs for our {focus} app and flag risky changes.', 'Refactor the {focus} notification service into smaller, testable modules.'],
    keywords: 'code coding developer software engineer web app website frontend backend api bug debug fix test testing react node python typescript javascript build feature refactor mobile ios android',
  },
  {
    id: 'data',
    name: 'Data & Analytics',
    short: 'Data',
    code: 'DAT',
    icon: BarChart3,
    roles: ['Data Analyst', 'SQL Specialist', 'BI Dashboard Builder', 'Forecasting Analyst', 'Data Engineer', 'Experimentation Analyst', 'Data Quality Auditor', 'Insights Reporter'],
    focuses: ['Revenue', 'Product Usage', 'Marketing Funnels', 'Supply Chain', 'Customer Churn', 'Finance KPIs', 'Operations'],
    blurb: 'Turns messy {focus} data into verified numbers and clear decisions.',
    long: 'Writes verified SQL, documents every assumption, and ships charts your leadership can read in thirty seconds.',
    capabilities: ['Natural-language to verified SQL', 'Cohort, funnel & retention models', 'Automated anomaly alerts', 'Weekly KPI memos with charts', 'A/B test design & significance checks', 'Warehouse modelling & data contracts'],
    prompts: ['Break down {focus} by segment for the last 6 quarters and flag outliers.', 'Build a weekly {focus} dashboard and explain the three biggest movers.', 'Audit our {focus} tables for duplicates and broken joins.'],
    keywords: 'data analytics analysis analyst sql dashboard bi report reporting metrics kpi chart forecast spreadsheet excel numbers insight warehouse experiment churn revenue',
  },
  {
    id: 'design',
    name: 'Design',
    short: 'Design',
    code: 'DSN',
    icon: PenTool,
    roles: ['UX Designer', 'UI Designer', 'Product Designer', 'Interaction Designer', 'Accessibility Auditor', 'Design Systems Lead', 'Prototyper', 'UX Researcher'],
    focuses: ['Mobile Apps', 'Web Apps', 'Landing Pages', 'Dashboards', 'E-commerce', 'Onboarding Flows'],
    blurb: 'Designs calm, accessible interfaces for {focus} with an editorial eye.',
    long: 'Critiques flows, tightens type and spacing, and hands off tokens, states and specs engineers can build from directly.',
    capabilities: ['Heuristic UX audits with fixes', 'WCAG 2.2 contrast & focus reviews', 'Design tokens & Tailwind themes', 'Wireframes to hi-fi prototypes', 'Micro-interaction & state specs', 'Usability test scripts & synthesis'],
    prompts: ['Audit our {focus} for friction and propose three quick wins.', 'Draft a design-token set for our {focus} in light and dark themes.', 'Prototype a cleaner first-run experience for our {focus}.'],
    keywords: 'design designer ui ux figma interface landing page website wireframe prototype mockup brand logo accessibility a11y layout typography visual',
  },
  {
    id: 'marketing',
    name: 'Content & Marketing',
    short: 'Marketing',
    code: 'MKT',
    icon: Megaphone,
    roles: ['Content Strategist', 'Copywriter', 'SEO Specialist', 'Social Media Manager', 'Email Marketer', 'Newsletter Editor', 'Ad Campaign Manager', 'Brand Storyteller'],
    focuses: ['B2B SaaS', 'D2C Brands', 'Education', 'Healthcare', 'Real Estate', 'Travel', 'Hospitality'],
    blurb: 'Writes on-brand campaigns and content that {focus} audiences actually read.',
    long: 'Learns your voice from past work, then plans, drafts and repurposes content across every channel—without generic filler.',
    capabilities: ['Brand voice calibration', 'Long-form articles & case studies', 'Keyword research & on-page SEO', 'Social calendars & post drafts', 'Lifecycle email sequences', 'Ad copy variants & testing plans'],
    prompts: ['Plan a 4-week launch campaign for our {focus} audience.', 'Rewrite our homepage copy for {focus} buyers in a warmer voice.', 'Turn last month’s webinar into five posts for {focus} readers.'],
    keywords: 'content marketing copy copywriting blog article seo social media instagram linkedin newsletter email campaign ads advertising launch brand story writing',
  },
  {
    id: 'sales',
    name: 'Sales & Growth',
    short: 'Sales',
    code: 'SLS',
    icon: TrendingUp,
    roles: ['Lead Researcher', 'Outbound SDR', 'Proposal Writer', 'CRM Hygienist', 'Deal Desk Analyst', 'Account Manager', 'Pricing Strategist', 'Partnership Scout'],
    focuses: ['Enterprise', 'Mid-Market', 'SMB', 'Agencies', 'Marketplaces'],
    blurb: 'Fills and moves your {focus} pipeline with researched, personal outreach.',
    long: 'Researches every account before writing a word, keeps your CRM spotless, and prepares proposals that close.',
    capabilities: ['Account & lead research briefs', 'Personalised outbound sequences', 'Proposal & RFP drafting', 'CRM clean-up & enrichment', 'Pricing & discount analysis', 'Renewal and upsell playbooks'],
    prompts: ['Research 25 {focus} accounts that match our ICP and draft first touches.', 'Draft a proposal for a {focus} prospect from these call notes.', 'Clean our CRM pipeline for {focus} deals and flag stalled ones.'],
    keywords: 'sales sell selling lead leads prospect outreach cold email crm pipeline deal proposal rfp pricing revenue growth account customer partnership',
  },
  {
    id: 'support',
    name: 'Customer Support',
    short: 'Support',
    code: 'SUP',
    icon: Headphones,
    roles: ['Support Agent', 'Ticket Triage Specialist', 'Voice Support Agent', 'Knowledge Base Writer', 'Onboarding Specialist', 'Escalation Manager', 'Live Chat Agent', 'Customer Success Manager'],
    focuses: ['SaaS', 'E-commerce', 'Telecom', 'Banking', 'Travel', 'Healthcare'],
    blurb: 'Answers {focus} customers around the clock with calm, accurate replies.',
    long: 'Resolves routine tickets end-to-end, escalates the tricky ones with full context, and keeps your help centre current.',
    capabilities: ['24/7 ticket & chat resolution', 'Voice call transcription & triage', 'Help-centre article drafting', 'Sentiment & churn-risk alerts', 'Multilingual replies in 30+ languages', 'CRM notes & hand-off summaries'],
    prompts: ['Triage today’s {focus} support queue and draft replies for the top 20.', 'Write help-centre articles for our five most-asked {focus} questions.', 'Summarise this week’s {focus} escalations for the product team.'],
    keywords: 'support customer service help desk helpdesk ticket chat call voice faq knowledge base onboarding success complaint refund reply',
  },
  {
    id: 'finance',
    name: 'Finance & Accounting',
    short: 'Finance',
    code: 'FIN',
    icon: Calculator,
    roles: ['Bookkeeper', 'Accounts Payable Clerk', 'Invoice Reconciler', 'Financial Analyst', 'Budget Planner', 'Tax Preparer', 'Expense Auditor', 'Payroll Specialist'],
    focuses: ['Startups', 'Agencies', 'Retail', 'Manufacturing', 'Non-profits'],
    blurb: 'Keeps the books, invoices and forecasts of {focus} accurate and audit-ready.',
    long: 'Reconciles every line, explains every variance in plain words, and never closes a month with loose ends.',
    capabilities: ['Monthly close & reconciliations', 'Invoice matching & AP runs', 'Cash-flow forecasts & scenarios', 'Budget vs. actuals reporting', 'Expense policy audits', 'Tax-ready ledgers & summaries'],
    prompts: ['Reconcile last month’s invoices for our {focus} entity and list mismatches.', 'Build a 12-month cash-flow forecast for a {focus} business.', 'Audit Q3 expenses for {focus} policy violations.'],
    keywords: 'finance accounting bookkeeping books invoice tax payroll budget forecast cash flow expense audit ledger reconcile cfo money',
  },
  {
    id: 'legal',
    name: 'Legal & Compliance',
    short: 'Legal',
    code: 'LGL',
    icon: Scale,
    roles: ['Contract Reviewer', 'Compliance Analyst', 'Privacy Officer', 'Policy Drafter', 'NDA Specialist', 'Risk Assessor', 'IP Researcher', 'Regulatory Tracker'],
    focuses: ['SaaS', 'Healthcare', 'Fintech', 'Employment', 'Data Privacy'],
    blurb: 'Reviews contracts and keeps {focus} work compliant, documented and low-risk.',
    long: 'Flags risky clauses in plain language, maps controls to frameworks, and keeps an audit trail for every recommendation.',
    capabilities: ['Clause-by-clause contract review', 'SOC 2, ISO 27001 & GDPR mapping', 'Privacy policy & DPA drafting', 'Regulatory change tracking', 'Risk registers & mitigations', 'Redlines with negotiation notes'],
    prompts: ['Review this {focus} vendor contract and flag the five riskiest clauses.', 'Map our controls to SOC 2 for a {focus} audit next quarter.', 'Draft a plain-language privacy policy for our {focus} product.'],
    keywords: 'legal law lawyer contract nda compliance soc soc2 gdpr hipaa iso policy privacy terms risk regulation regulatory audit patent trademark',
  },
  {
    id: 'people',
    name: 'People & HR',
    short: 'People',
    code: 'HRP',
    icon: Users,
    roles: ['Recruiter', 'Candidate Screener', 'Interview Scheduler', 'Onboarding Coordinator', 'HR Policy Advisor', 'Performance Review Writer', 'Compensation Analyst', 'Engagement Lead'],
    focuses: ['Engineering Hiring', 'Sales Hiring', 'Remote Teams', 'Startups', 'Enterprise'],
    blurb: 'Hires, onboards and supports people for {focus} with care and speed.',
    long: 'Writes inclusive job posts, screens fairly against clear rubrics, and makes every new hire’s first week effortless.',
    capabilities: ['Job descriptions & scorecards', 'Résumé screening against rubrics', 'Interview scheduling across time zones', 'Onboarding plans & checklists', 'Policy handbooks & FAQs', 'Compensation benchmarking'],
    prompts: ['Write a job post and scorecard for {focus}.', 'Screen these 60 applicants for {focus} and shortlist the top 10.', 'Build a 30-day onboarding plan for {focus}.'],
    keywords: 'hr human resources people hire hiring recruit recruiting recruiter talent interview candidate resume onboarding employee team culture compensation',
  },
  {
    id: 'cloud',
    name: 'DevOps & Cloud',
    short: 'DevOps',
    code: 'CLD',
    icon: Server,
    roles: ['DevOps Engineer', 'Site Reliability Engineer', 'Cloud Architect', 'CI/CD Specialist', 'Kubernetes Operator', 'Cost Optimizer', 'Incident Commander', 'Infrastructure Auditor'],
    focuses: ['AWS', 'Google Cloud', 'Azure', 'Serverless', 'Edge & CDN', 'Hybrid Cloud'],
    blurb: 'Keeps {focus} infrastructure fast, green and cost-efficient around the clock.',
    long: 'Watches deploy telemetry, trims CI minutes and cloud bills, and writes calm post-mortems when things go sideways.',
    capabilities: ['CI/CD pipeline tuning', 'Infrastructure-as-code reviews', 'SLO dashboards & alerting', 'Cloud cost right-sizing', 'Incident timelines & post-mortems', 'Security & drift detection'],
    prompts: ['Find the top 10 cost savings in our {focus} account this month.', 'Speed up our CI pipeline deploying to {focus}.', 'Write a post-mortem for last night’s {focus} outage.'],
    keywords: 'devops cloud aws azure gcp server infrastructure deploy deployment ci cd pipeline kubernetes docker terraform uptime outage incident monitoring cost sre hosting',
  },
  {
    id: 'security',
    name: 'Cybersecurity',
    short: 'Security',
    code: 'SEC',
    icon: ShieldCheck,
    roles: ['Security Analyst', 'Penetration Tester', 'Threat Hunter', 'Vulnerability Scanner', 'Access Auditor', 'Phishing Defender', 'Security Policy Writer', 'SOC Monitor'],
    focuses: ['Web Apps', 'Cloud', 'Endpoints', 'Identity', 'APIs', 'Networks'],
    blurb: 'Hunts threats and hardens your {focus} before attackers get curious.',
    long: 'Scans continuously, prioritises by real exploitability, and explains every fix so your team learns as it patches.',
    capabilities: ['Continuous vulnerability scanning', 'OWASP Top 10 testing', 'Access & permission reviews', 'Phishing simulation & triage', 'Security policies & runbooks', '24/7 alert monitoring'],
    prompts: ['Run an OWASP Top 10 review of our {focus} and rank the fixes.', 'Audit who has admin access across our {focus}.', 'Draft an incident-response runbook for {focus} breaches.'],
    keywords: 'security cybersecurity cyber secure hack hacker pentest penetration vulnerability threat phishing malware firewall soc access identity password breach compliance',
  },
  {
    id: 'research',
    name: 'Research',
    short: 'Research',
    code: 'RSR',
    icon: Microscope,
    roles: ['Market Researcher', 'Competitive Analyst', 'Academic Researcher', 'Patent Searcher', 'Trend Scout', 'Survey Analyst', 'Fact Checker', 'Literature Reviewer'],
    focuses: ['AI & ML', 'Climate Tech', 'Healthcare', 'Consumer Goods', 'Fintech'],
    blurb: 'Synthesises {focus} papers, markets and signals into cited briefs.',
    long: 'Reads widely, cites everything, and separates evidence from opinion so you can decide with confidence.',
    capabilities: ['Citation-backed research briefs', 'Competitive landscape maps', 'Survey design & analysis', 'Patent & prior-art searches', 'Trend and signal tracking', 'Fact-checking with sources'],
    prompts: ['Map the top 15 competitors in {focus} with pricing and positioning.', 'Summarise the last 12 months of {focus} research with citations.', 'Fact-check this {focus} article and list corrections.'],
    keywords: 'research researcher market competitor competitive analysis study paper academic survey trend patent fact check report insights',
  },
  {
    id: 'training',
    name: 'Training & Education',
    short: 'Training',
    code: 'EDU',
    icon: GraduationCap,
    roles: ['Course Designer', 'IT Tutor', 'Quiz Builder', 'Curriculum Planner', 'Lab Instructor', 'Certification Coach', 'Lesson Summarizer', 'Learning Path Advisor'],
    focuses: ['Web Development', 'Networking', 'Cloud Computing', 'Cybersecurity', 'Data Science', 'Office Productivity', 'Python Programming', 'UI/UX Design'],
    blurb: 'Builds hands-on {focus} lessons, labs and quizzes that actually stick.',
    long: 'Backed by GUIDESOFT’s training-centre playbooks—turns any topic into structured lessons, practice labs and fair assessments.',
    capabilities: ['Course outlines & lesson plans', 'Hands-on lab exercises', 'Quizzes with answer keys', 'Certification prep roadmaps', 'Personalised learning paths', 'Lecture notes & summaries'],
    prompts: ['Design a 6-week {focus} course for beginners with weekly labs.', 'Create a 20-question {focus} quiz with explanations.', 'Build a certification study plan for {focus} in 30 days.'],
    keywords: 'training teach teaching course class lesson tutor tutoring student learn learning quiz exam certification bootcamp curriculum education school',
  },
  {
    id: 'product',
    name: 'Product & Strategy',
    short: 'Product',
    code: 'PRD',
    icon: Compass,
    roles: ['Product Manager', 'Roadmap Planner', 'PRD Writer', 'User Interviewer', 'Feature Prioritizer', 'Launch Coordinator', 'OKR Coach', 'Strategy Analyst'],
    focuses: ['B2B SaaS', 'Consumer Apps', 'Marketplaces', 'AI Products', 'Developer Tools'],
    blurb: 'Turns fuzzy ideas into clear specs, roadmaps and launches for {focus}.',
    long: 'Interviews users, writes crisp PRDs, and keeps every launch on schedule with owners, dates and risks in one place.',
    capabilities: ['PRDs with acceptance criteria', 'Roadmaps & RICE prioritisation', 'User interview guides & synthesis', 'Launch plans & checklists', 'OKR drafting & check-ins', 'Market sizing & strategy memos'],
    prompts: ['Write a PRD for a referral feature in our {focus} product.', 'Prioritise these 40 {focus} feature requests with RICE.', 'Plan the launch of our new {focus} pricing page.'],
    keywords: 'product manager pm roadmap prd spec feature strategy launch okr prioritize prioritise user interview mvp startup idea plan planning',
  },
  {
    id: 'operations',
    name: 'Operations',
    short: 'Operations',
    code: 'OPS',
    icon: Boxes,
    roles: ['Operations Manager', 'Process Automator', 'Vendor Coordinator', 'Inventory Planner', 'Logistics Planner', 'Procurement Analyst', 'Quality Inspector', 'SOP Writer'],
    focuses: ['E-commerce', 'Manufacturing', 'Retail', 'Hospitality', 'Logistics'],
    blurb: 'Streamlines {focus} processes, vendors and inventory so work just flows.',
    long: 'Maps how work really happens, automates the repetitive parts, and documents the rest as clear SOPs.',
    capabilities: ['Process mapping & automation', 'Vendor comparisons & follow-ups', 'Inventory & demand planning', 'Shipping & route optimisation', 'Quality checklists & audits', 'SOPs and training docs'],
    prompts: ['Map our {focus} order-to-delivery process and find the bottlenecks.', 'Compare three {focus} vendors on price, SLA and risk.', 'Write SOPs for our {focus} returns workflow.'],
    keywords: 'operations ops process workflow automation automate vendor supplier inventory logistics shipping procurement quality sop efficiency',
  },
  {
    id: 'executive',
    name: 'Executive Office',
    short: 'Executive',
    code: 'EXE',
    icon: Briefcase,
    roles: ['Executive Assistant', 'Chief of Staff', 'Meeting Scribe', 'Inbox Manager', 'Travel Planner', 'Board Deck Builder', 'Investor Update Writer', 'Calendar Strategist'],
    focuses: ['Founders', 'CEOs', 'Investors', 'Agencies', 'Non-profits'],
    blurb: 'Protects the time and focus of busy {focus} with flawless follow-through.',
    long: 'Triages inboxes, defends calendars, prepares crisp briefs and never lets a commitment slip.',
    capabilities: ['Inbox triage & draft replies', 'Timezone-aware scheduling', 'Meeting notes & action items', 'Board & investor updates', 'Travel itineraries & bookings', 'Weekly priority digests'],
    prompts: ['Clear my inbox and draft replies for everything urgent.', 'Prepare a one-page brief before my 3 pm meeting.', 'Write this month’s investor update from these metrics.'],
    keywords: 'executive assistant admin calendar schedule scheduling meeting inbox email travel board deck investor update notes ceo founder chief staff',
  },
  {
    id: 'automation',
    name: 'AI & Automation',
    short: 'AI & Automation',
    code: 'AIA',
    icon: Bot,
    roles: ['Prompt Engineer', 'Workflow Automator', 'Chatbot Builder', 'RAG Specialist', 'Model Evaluator', 'Agent Orchestrator', 'Data Labeler', 'Integration Builder'],
    focuses: ['Support Bots', 'Internal Knowledge', 'Document Processing', 'Sales Workflows', 'Voice Assistants', 'Analytics Pipelines', 'Back-office Ops'],
    blurb: 'Designs and ships reliable AI automations for {focus}.',
    long: 'Builds evaluated, observable automations—with guardrails, fallbacks and humans in the loop where it matters.',
    capabilities: ['Prompt design & evaluation suites', 'Retrieval (RAG) over your docs', 'No-code & API workflow builds', 'Chatbot flows with guardrails', 'Model comparison & cost tuning', 'Integrations across 300+ apps'],
    prompts: ['Build a RAG assistant over our {focus} documentation.', 'Automate our {focus} hand-offs between email, CRM and Slack.', 'Evaluate three models for {focus} on accuracy and cost.'],
    keywords: 'ai artificial intelligence automation automate bot chatbot llm gpt prompt rag workflow zapier integration machine learning model',
  },
];

export const DEPT_BY_ID: Record<string, Department> = Object.fromEntries(
  DEPARTMENTS.map((d) => [d.id, d])
);

/* ------------------------------------------------------------------ */
/* Deterministic generation helpers                                    */
/* ------------------------------------------------------------------ */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], rand: () => number): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function weighted<T>(rand: () => number, entries: Array<[T, number]>): T {
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let r = rand() * total;
  for (const [value, w] of entries) {
    r -= w;
    if (r <= 0) return value;
  }
  return entries[entries.length - 1][0];
}

export function makeAvatarTraits(rand: () => number): AvatarTraits {
  const hair = weighted<HairStyle>(rand, [
    ['crop', 14],
    ['sidepart', 12],
    ['curly', 11],
    ['bun', 8],
    ['long', 12],
    ['bob', 9],
    ['ponytail', 8],
    ['buzz', 8],
    ['wavy', 10],
    ['bald', 5],
  ]);
  const longish = hair === 'long' || hair === 'bob' || hair === 'ponytail' || hair === 'bun';
  const headwear = weighted<AvatarTraits['headwear']>(
    rand,
    hair === 'long' || hair === 'bob'
      ? [
          ['none', 85],
          ['headphones', 15],
        ]
      : [
          ['none', 60],
          ['beanie', 13],
          ['cap', 11],
          ['headphones', 16],
        ]
  );
  const clothing = weighted<AvatarTraits['clothing']>(rand, [
    ['crew', 22],
    ['collar', 22],
    ['turtleneck', 16],
    ['tie', 12],
    ['scarf', 10],
    ['hoodie', 18],
  ]);
  let shirt = weighted<AvatarTraits['shirt']>(rand, [
    ['paper', 40],
    ['ink', 30],
    ['cloud', 22],
    ['orange', 8],
  ]);
  if ((clothing === 'tie' || clothing === 'scarf') && shirt === 'orange') shirt = 'ink';
  const facialHair: AvatarTraits['facialHair'] = longish
    ? rand() < 0.08
      ? 'stubble'
      : 'none'
    : weighted<AvatarTraits['facialHair']>(rand, [
        ['none', 50],
        ['beard', 20],
        ['stubble', 18],
        ['mustache', 12],
      ]);

  return {
    hair,
    hairTone: rand() < 0.72 ? 'ink' : 'light',
    headwear,
    accentHat: rand() < 0.55,
    glasses: weighted<AvatarTraits['glasses']>(rand, [
      ['none', 52],
      ['round', 24],
      ['rect', 24],
    ]),
    facialHair,
    clothing,
    shirt,
    eyes: rand() < 0.8 ? 'dot' : 'smile',
    mouth: weighted<AvatarTraits['mouth']>(rand, [
      ['smile', 50],
      ['neutral', 38],
      ['grin', 12],
    ]),
    earrings: headwear !== 'headphones' && rand() < 0.18,
    backdrop: weighted<AvatarTraits['backdrop']>(rand, [
      ['none', 50],
      ['sun', 25],
      ['cloud', 25],
    ]),
    tilt: Math.round((rand() * 6 - 3) * 10) / 10,
  };
}

const FIRST_NAMES = [
  'Amara', 'Leo', 'Ines', 'Kai', 'Noor', 'Mateo', 'Sana', 'Theo', 'Yara', 'Ravi', 'Elif', 'Jonas',
  'Mina', 'Omar', 'Freya', 'Hugo', 'Aiko', 'Diego', 'Lena', 'Tariq', 'Zoe', 'Arjun', 'Maya', 'Felix',
  'Priya', 'Lucas', 'Hana', 'Idris', 'Clara', 'Malik', 'Sofia', 'Emre', 'Nia', 'Rafael', 'Ayla', 'Kenji',
  'Lucia', 'Bilal', 'Iris', 'Mateus', 'Esme', 'Farid', 'June', 'Nikolai', 'Selin', 'Tomas', 'Asha', 'Pablo',
  'Rhea', 'Zain', 'Vera', 'Yusuf', 'Alma', 'Bruno', 'Dalia', 'Ezra', 'Greta', 'Hamza', 'Isla', 'Jun',
  'Kofi', 'Lior', 'Mira', 'Niko', 'Ali', 'Fatima', 'Hassan', 'Ayesha', 'Imran', 'Sara', 'Usman', 'Zara',
];
const INITIALS = 'ABCDEFGHIJKLMNOPRSTVWYZ';
const TINTS = ['#F0ECE4', '#E9EEF1', '#F3EFE8', '#ECEAE3', '#F2EEE7', '#E6ECEF'];

const rand = mulberry32(20260517);
const usedNames = new Set<string>();

function makeName(): string {
  for (let tries = 0; tries < 80; tries++) {
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const initial = INITIALS[Math.floor(rand() * INITIALS.length)];
    const candidate = `${first} ${initial}.`;
    if (!usedNames.has(candidate)) {
      usedNames.add(candidate);
      return candidate;
    }
  }
  return `Agent ${usedNames.size + 1}`;
}

const draft: AgentProfile[] = [];

DEPARTMENTS.forEach((dept) => {
  dept.roles.forEach((role, ri) => {
    dept.focuses.forEach((focus, fi) => {
      const name = makeName();
      const fill = (s: string) => s.replace(/\{focus\}/g, focus);
      const statusRoll = rand();
      draft.push({
        id: `${dept.id}-${ri}-${fi}`,
        seat: '',
        name,
        role,
        focus,
        department: dept.name,
        departmentId: dept.id,
        gate: dept.code,
        shortDesc: fill(dept.blurb),
        fullDesc: `${name.split(' ')[0]} is a ${role} agent tuned for ${focus}. ${dept.long}`,
        capabilities: shuffle(dept.capabilities, rand).slice(0, 4),
        samplePrompt: fill(dept.prompts[Math.floor(rand() * dept.prompts.length)]),
        status: statusRoll < 0.72 ? 'On Duty' : statusRoll < 0.9 ? 'Boarding' : 'New Arrival',
        windowTint: TINTS[Math.floor(rand() * TINTS.length)],
        rating: Math.round((4.6 + rand() * 0.4) * 10) / 10,
        tasks: Math.round(600 + Math.pow(rand(), 2) * 48000),
        avatar: makeAvatarTraits(rand),
        keywords: dept.keywords,
      });
    });
  });
});

/** 816 procedurally generated specialists, seated across rows 10–145 */
export const ROSTER: AgentProfile[] = shuffle(draft, rand).map((agent, i) => ({
  ...agent,
  seat: `${10 + Math.floor(i / 6)}${'ABCDEF'[i % 6]}`,
}));

const CREW_META: Record<string, { departmentId: string; focus: string; tasks: number }> = {
  researcher: { departmentId: 'research', focus: 'Market Intelligence', tasks: 48200 },
  support: { departmentId: 'support', focus: 'Voice & Tickets', tasks: 61400 },
  executive: { departmentId: 'executive', focus: 'Founders & CEOs', tasks: 39800 },
  developer: { departmentId: 'engineering', focus: 'Full-Stack Web', tasks: 57300 },
  strategist: { departmentId: 'marketing', focus: 'Editorial & Launches', tasks: 33600 },
  analyst: { departmentId: 'data', focus: 'Revenue & Retention', tasks: 44900 },
  architect: { departmentId: 'engineering', focus: 'Systems & RFCs', tasks: 28700 },
  designer: { departmentId: 'design', focus: 'Product Interfaces', tasks: 36100 },
  devops: { departmentId: 'cloud', focus: 'CI/CD & Uptime', tasks: 52800 },
};

/** The 9 hand-drawn hero agents, enriched with department metadata */
export const FEATURED_CREW: AgentProfile[] = AGENT_CREW.map((agent) => {
  const meta = CREW_META[agent.id];
  const dept = meta ? DEPT_BY_ID[meta.departmentId] : undefined;
  return {
    ...agent,
    departmentId: meta?.departmentId,
    focus: meta?.focus,
    tasks: meta?.tasks,
    department: dept?.name,
    gate: dept?.code,
    rating: 5.0,
    keywords: dept?.keywords,
  };
});

/** Full manifest: featured crew + roster */
export const ROSTER_ALL: AgentProfile[] = [...FEATURED_CREW, ...ROSTER];
export const ROSTER_TOTAL = ROSTER_ALL.length;

export const DEPT_COUNTS: Record<string, number> = ROSTER_ALL.reduce<Record<string, number>>(
  (acc, a) => {
    if (a.departmentId) acc[a.departmentId] = (acc[a.departmentId] ?? 0) + 1;
    return acc;
  },
  {}
);

export const AVG_RATING =
  Math.round((ROSTER_ALL.reduce((s, a) => s + (a.rating ?? 0), 0) / ROSTER_TOTAL) * 10) / 10;

/** Mixed selection used by the animated boarding-pass marquee */
export const MARQUEE_MIX: AgentProfile[] = shuffle(
  [...FEATURED_CREW, ...shuffle(ROSTER, rand).slice(0, 19)],
  rand
);

/** Rotating "Now boarding" ticker */
export const BOARDING_SEQUENCE: AgentProfile[] = shuffle(ROSTER, rand).slice(0, 30);

/* ------------------------------------------------------------------ */
/* Search & sort                                                       */
/* ------------------------------------------------------------------ */

export type SortKey = 'match' | 'seat' | 'rating' | 'tasks' | 'az';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'for', 'to', 'of', 'in', 'on', 'my', 'our', 'we', 'i', 'me', 'with',
  'by', 'at', 'is', 'be', 'do', 'need', 'want', 'help', 'someone', 'agent', 'agents', 'please', 'can',
  'who', 'that', 'this', 'it', 'get', 'make', 'new', 'some', 'us', 'your', 'you', 'from', 'into', 'up',
  'build', 'building', 'create', 'creating', 'prepare', 'reduce', 'improve', 'start', 'set', 'our',
]);

export function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9+#/]+/)
    .map((t) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Weighted keyword routing — role > focus > department > keywords > name */
export function searchRoster(list: AgentProfile[], query: string): AgentProfile[] {
  const tokens = tokenize(query);
  if (!tokens.length) return list;

  const matchers = tokens.map((t) => {
    if (t.length <= 3) {
      const re = new RegExp(`(^|[^a-z0-9])${escapeRegExp(t)}([^a-z0-9]|$)`);
      return (s: string) => re.test(s);
    }
    return (s: string) => s.includes(t);
  });

  const scored: Array<{ agent: AgentProfile; score: number }> = [];
  for (const agent of list) {
    const role = agent.role.toLowerCase();
    const focus = (agent.focus ?? '').toLowerCase();
    const dept = (agent.department ?? '').toLowerCase();
    const kw = agent.keywords ?? '';
    const name = agent.name.toLowerCase();
    let score = 0;
    for (const match of matchers) {
      if (match(role)) score += 4;
      if (match(focus)) score += 3;
      if (match(dept)) score += 2;
      if (match(kw)) score += 1.5;
      if (match(name)) score += 1;
    }
    if (score > 0) scored.push({ agent, score });
  }

  scored.sort(
    (x, y) =>
      y.score - x.score ||
      (y.agent.rating ?? 0) - (x.agent.rating ?? 0) ||
      (y.agent.tasks ?? 0) - (x.agent.tasks ?? 0)
  );
  return scored.map((s) => s.agent);
}

const seatValue = (seat: string) => {
  const row = parseInt(seat, 10) || 0;
  const letter = seat.replace(/[0-9]/g, '');
  return row * 10 + (letter ? 'ABCDEF'.indexOf(letter) + 1 : 0);
};

export function sortAgents(list: AgentProfile[], key: Exclude<SortKey, 'match'>): AgentProfile[] {
  const arr = list.slice();
  switch (key) {
    case 'rating':
      return arr.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.tasks ?? 0) - (a.tasks ?? 0));
    case 'tasks':
      return arr.sort((a, b) => (b.tasks ?? 0) - (a.tasks ?? 0));
    case 'az':
      return arr.sort((a, b) => a.role.localeCompare(b.role) || a.name.localeCompare(b.name));
    default:
      return arr.sort((a, b) => seatValue(a.seat) - seatValue(b.seat));
  }
}

export function formatTasks(n?: number): string {
  if (!n) return '—';
  if (n >= 10000) return `${Math.round(n / 1000)}k`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}
