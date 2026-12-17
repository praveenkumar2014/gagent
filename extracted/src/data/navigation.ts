import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  Bot,
  Building2,
  Calculator,
  Cloud,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  HeartHandshake,
  Headphones,
  Landmark,
  Network,
  PenTool,
  Rocket,
  Scale,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from 'lucide-react';

export const COMPANY_URL = 'https://guideitsol.com';

export type NavAction =
  | { type: 'directory'; department?: string; query?: string }
  | { type: 'anchor'; href: string }
  | { type: 'external'; href: string }
  | { type: 'download' };

export interface NavLink {
  label: string;
  description?: string;
  icon: LucideIcon;
  action: NavAction;
}

export const MEGA_MENUS = [
  { id: 'agents', label: 'Agents' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'training', label: 'Training' },
] as const;

export type MegaMenuId = (typeof MEGA_MENUS)[number]['id'];

export const SOLUTIONS_BY_TEAM: NavLink[] = [
  { label: 'Startups', description: 'Lean crews that ship from day one.', icon: Rocket, action: { type: 'directory', query: 'Startups' } },
  { label: 'Agencies', description: 'Scale delivery without scaling headcount.', icon: Building2, action: { type: 'directory', query: 'Agencies' } },
  { label: 'Enterprise', description: 'Governed agents with full audit trails.', icon: Landmark, action: { type: 'directory', query: 'Enterprise' } },
  { label: 'Non-profits', description: 'Do more for your mission, for less.', icon: HeartHandshake, action: { type: 'directory', query: 'Non-profits' } },
  { label: 'Education', description: 'Tutors, course builders & lab instructors.', icon: GraduationCap, action: { type: 'directory', department: 'training' } },
];

export const SOLUTIONS_BY_GOAL: NavLink[] = [
  { label: 'Ship software faster', description: 'Engineering, QA & review.', icon: Code2, action: { type: 'directory', department: 'engineering' } },
  { label: 'Support customers 24/7', description: 'Tickets, chat & voice.', icon: Headphones, action: { type: 'directory', department: 'support' } },
  { label: 'Grow your pipeline', description: 'Research, outreach, proposals.', icon: TrendingUp, action: { type: 'directory', department: 'sales' } },
  { label: 'Decide with data', description: 'SQL, dashboards, forecasts.', icon: BarChart3, action: { type: 'directory', department: 'data' } },
  { label: 'Close the books', description: 'Invoices, payroll & tax.', icon: Calculator, action: { type: 'directory', department: 'finance' } },
  { label: 'Stay compliant', description: 'Contracts, SOC 2 & privacy.', icon: Scale, action: { type: 'directory', department: 'legal' } },
  { label: 'Harden security', description: 'Pentests & 24/7 monitoring.', icon: ShieldCheck, action: { type: 'directory', department: 'security' } },
  { label: 'Automate the busywork', description: 'Workflows, bots & RAG.', icon: Bot, action: { type: 'directory', department: 'automation' } },
];

const track = (label: string, description: string, icon: LucideIcon): NavLink => ({
  label,
  description,
  icon,
  action: { type: 'directory', department: 'training', query: label },
});

export const TRAINING_TRACKS: NavLink[] = [
  track('Web Development', 'HTML to full-stack React & Laravel.', Globe),
  track('Networking', 'Routing, switching & hands-on labs.', Network),
  track('Cloud Computing', 'AWS, Azure & Google Cloud basics.', Cloud),
  track('Cybersecurity', 'Ethical hacking & secure operations.', ShieldCheck),
  track('Data Science', 'Python, SQL, ML & dashboards.', Database),
  track('Python Programming', 'From first script to automation.', Terminal),
  track('UI/UX Design', 'Figma, research & design systems.', PenTool),
  track('Office Productivity', 'Excel, Word & PowerPoint mastery.', FileSpreadsheet),
];
