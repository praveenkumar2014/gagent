import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Code2,
  GraduationCap,
  Headphones,
  PenTool,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import type { AgentProfile } from '../data/agents';
import {
  AVG_RATING,
  BOARDING_SEQUENCE,
  DEPARTMENTS,
  DEPT_COUNTS,
  MARQUEE_MIX,
  ROSTER_ALL,
  ROSTER_TOTAL,
  searchRoster,
} from '../data/roster';
import { Button, Card, CardEyebrow, CardTitle, Chip, Container, Input, SectionHeading } from '@/components/ui';
import { BlurFade, BorderBeam, DotPattern, MagicCard, Marquee, NumberTicker, OrbitingCircles } from '@/components/magicui';
import { AgentWindow } from './AgentWindow';
import { BoardingPassCard } from './BoardingPassCard';
import { DepartmentChips } from './DepartmentChips';
import { GuidePortrait } from './GuidePortrait';

const EASE = [0.22, 1, 0.36, 1] as const;
const ROW_SIZE = 14;

interface AgentRosterProps {
  onSelectAgent: (agent: AgentProfile) => void;
  onOpenDirectory: (department?: string, query?: string) => void;
}

/* ----------------------------- Now boarding ---------------------------- */

function NowBoarding() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % BOARDING_SEQUENCE.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  const agent = BOARDING_SEQUENCE[index];

  return (
    <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pl-3 pr-4">
      <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
      </span>
      <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
        Now boarding
      </span>
      <span className="h-3 w-px flex-shrink-0 bg-white/15" aria-hidden="true" />
      <span className="relative h-[18px] min-w-0 flex-1 overflow-hidden sm:w-[310px] sm:flex-none" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={agent.id}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="block truncate text-xs leading-[18px] text-muted"
          >
            Seat <span className="font-bold text-foreground">{agent.seat}</span> · {agent.name}, {agent.role}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

/* ----------------------------- Ask the Guide --------------------------- */

const SUGGESTIONS = ['Build a landing page', 'Prepare for SOC 2', 'Teach a Python course', 'Reduce cloud costs', 'Hire engineers'];

const GUIDE_STEPS = [
  { title: 'Describe the job', desc: 'Plain words, any language.' },
  { title: 'The Guide routes it', desc: 'Matched to the right specialists.' },
  { title: 'Your crew delivers', desc: 'You review, approve and ship.' },
];

const ORBIT_ICONS = [
  { Icon: Code2, label: 'Engineering' },
  { Icon: PenTool, label: 'Design' },
  { Icon: BarChart3, label: 'Data' },
  { Icon: Headphones, label: 'Support' },
  { Icon: ShieldCheck, label: 'Security' },
  { Icon: GraduationCap, label: 'Training' },
];

function AskTheGuide({ className = '', onSelectAgent, onOpenDirectory }: AgentRosterProps & { className?: string }) {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const hasQuery = deferred.trim().length > 0;
  const matches = useMemo(
    () => (hasQuery ? searchRoster(ROSTER_ALL, deferred).slice(0, 3) : []),
    [deferred, hasQuery]
  );

  return (
    <BlurFade className={className}>
      <Card id="guide" className="flex h-full flex-col overflow-hidden bg-surface p-6 sm:p-8">
        <BorderBeam size={160} duration={10} borderWidth={1.5} />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="relative flex h-[200px] w-[200px] flex-shrink-0 items-center justify-center sm:h-[216px] sm:w-[216px]">
            <GuidePortrait className="w-[118px] sm:w-[128px]" />
            <OrbitingCircles radius={94} iconSize={30} duration={26}>
              {ORBIT_ICONS.map(({ Icon, label }) => (
                <span
                  key={label}
                  title={label}
                  className="flex h-full w-full items-center justify-center rounded-full border border-border-strong bg-surface-2 text-brand-orange shadow-[0_0_16px_-4px_rgba(255,98,33,0.65)]"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              ))}
            </OrbitingCircles>
          </div>
          <div className="min-w-0">
            <CardEyebrow>Captain on board · The Guide</CardEyebrow>
            <h3 className="mt-1.5 text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-3xl">
              Not sure who to hire?
              <br />
              <span className="text-brand-gradient">Ask the Guide.</span>
            </h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted">
              Describe the job in plain words. The Guide routes it to the right specialists among {ROSTER_TOTAL}{' '}
              agents and coordinates every hand-off.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onOpenDirectory('all', query.trim());
          }}
          className="mt-6 flex flex-col gap-2.5 sm:flex-row"
        >
          <Input
            wrapperClassName="flex-1"
            icon={<Search />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Audit our checkout UX before launch"
            aria-label="Describe a task for the Guide"
            className="h-12"
          />
          <Button type="submit" size="lg">
            Ask the Guide <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-0.5 text-xs text-subtle">Try:</span>
          {SUGGESTIONS.map((s) => (
            <Chip key={s} active={query === s} onClick={() => setQuery(s)} className="px-3 py-1 text-xs font-medium">
              {s}
            </Chip>
          ))}
        </div>

        <div className="mt-6 border-t border-dashed border-white/10 pt-5">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-subtle">
            <Sparkles className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
            {hasQuery ? (matches.length ? 'The Guide would assign' : 'No exact match yet') : 'Routing preview'}
          </p>
          <div className="grid min-h-[62px] grid-cols-1 gap-2.5 sm:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {matches.length > 0
                ? matches.map((agent, i) => (
                    <motion.button
                      key={agent.id}
                      type="button"
                      layout
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, delay: i * 0.06, ease: EASE }}
                      onClick={() => onSelectAgent(agent)}
                      className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-surface-2 p-2 pr-3 text-left transition-all hover:border-brand-orange/50 hover:shadow-[0_12px_30px_-14px_rgba(255,64,40,0.6)]"
                    >
                      <AgentWindow agent={agent} size="xs" className="w-[36px] flex-shrink-0" />
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-bold text-foreground">{agent.role}</span>
                        <span className="block truncate text-[11px] text-muted">
                          {agent.name} · {agent.focus}
                        </span>
                      </span>
                    </motion.button>
                  ))
                : [0, 1, 2].map((n) => (
                    <motion.div
                      key={`placeholder-${n}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, delay: n * 0.05 }}
                      className={cn(
                        n > 0 ? 'hidden sm:flex' : 'flex',
                        'items-center gap-2.5 rounded-xl border border-dashed border-white/12 p-2 pr-3'
                      )}
                    >
                      <span className="aspect-[0.76] w-[36px] flex-shrink-0 rounded-[12px] border border-dashed border-white/15" />
                      <span className="flex-1 space-y-1.5">
                        <span className="block h-2 w-4/5 rounded-full bg-white/10" />
                        <span className="block h-2 w-3/5 rounded-full bg-white/[0.06]" />
                      </span>
                    </motion.div>
                  ))}
            </AnimatePresence>
          </div>
          {hasQuery && matches.length === 0 && (
            <p className="mt-3 text-xs text-muted">
              Try a broader word — or press “Ask the Guide” and the Guide will assemble a custom crew.
            </p>
          )}
        </div>

        <div className="mt-auto pt-6">
          <ol className="grid grid-cols-1 gap-3 border-t border-dashed border-white/10 pt-5 sm:grid-cols-3 sm:gap-4">
            {GUIDE_STEPS.map((step, i) => (
              <li key={step.title} className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-gradient text-[11px] font-bold tabular-nums text-white">
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-bold text-foreground">{step.title}</span>
                  <span className="block text-[11.5px] leading-snug text-muted">{step.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Card>
    </BlurFade>
  );
}

/* -------------------------------- Section ------------------------------ */

const STATS: Array<{ key: string; value: React.ReactNode; label: string }> = [
  { key: 'agents', value: <NumberTicker value={ROSTER_TOTAL} />, label: 'specialist agents aboard' },
  { key: 'departments', value: <NumberTicker value={DEPARTMENTS.length} />, label: 'departments, one crew' },
  {
    key: 'rating',
    value: (
      <>
        <NumberTicker value={AVG_RATING} decimalPlaces={1} />
        <Star
          className="ml-1.5 inline-block h-6 w-6 fill-brand-orange align-baseline text-brand-orange md:h-7 md:w-7"
          aria-hidden="true"
        />
      </>
    ),
    label: 'average task rating',
  },
  { key: 'duty', value: <span className="text-brand-gradient">24/7</span>, label: 'on duty in every time zone' },
];

export function AgentRoster({ onSelectAgent, onOpenDirectory }: AgentRosterProps) {
  const [activeDept, setActiveDept] = useState<string>('all');

  const rows = useMemo(() => {
    const pool = activeDept === 'all' ? MARQUEE_MIX : ROSTER_ALL.filter((a) => a.departmentId === activeDept);
    const half = Math.ceil(pool.length / 2);
    const first = pool.slice(0, Math.min(half, ROW_SIZE));
    const second = pool.slice(half, half + ROW_SIZE);
    return [first, second.length >= 4 ? second : [...first].reverse()];
  }, [activeDept]);

  const shownCount = useMemo(() => new Set([...rows[0], ...rows[1]].map((a) => a.id)).size, [rows]);
  const activeMeta = activeDept === 'all' ? null : (DEPARTMENTS.find((d) => d.id === activeDept) ?? null);

  const manifest = useMemo(
    () => [...DEPARTMENTS].sort((a, b) => (DEPT_COUNTS[b.id] ?? 0) - (DEPT_COUNTS[a.id] ?? 0)),
    []
  );
  const maxCount = DEPT_COUNTS[manifest[0].id] ?? 1;
  const topManifest = manifest.slice(0, 8);
  const restManifest = manifest.slice(8);
  const manifestRef = useRef<HTMLUListElement>(null);
  const manifestInView = useInView(manifestRef, { once: true, margin: '-60px' });

  return (
    <section id="roster" aria-labelledby="roster-title" className="relative w-full overflow-hidden pb-20 pt-20 sm:pt-24 md:pb-28 md:pt-32">
      <DotPattern className="[mask-image:radial-gradient(900px_circle_at_50%_0%,white,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,49,49,0.16),transparent)] blur-2xl"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="The full roster"
          titleId="roster-title"
          title={
            <>
              <span className="relative inline-block whitespace-nowrap tabular-nums">
                <span className="invisible">800+</span>
                <span className="absolute inset-0">
                  <NumberTicker value={800} className="text-brand-gradient" />
                  <span className="text-brand-gradient">+</span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-[10px] w-full overflow-visible sm:-bottom-2 sm:h-[14px]"
                >
                  <defs>
                    <linearGradient id="roster-underline" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF3131" />
                      <stop offset="100%" stopColor="#FF7A21" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M3 14C46 6 118 3 197 10"
                    fill="none"
                    stroke="url(#roster-underline)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.7, ease: 'easeInOut' }}
                  />
                </svg>
              </span>{' '}
              specialist agents,
              <br className="hidden sm:inline" /> boarding now.
            </>
          }
          aside={
            <>
              <p className="text-sm leading-relaxed text-muted md:text-base">
                From SQL tuning to SOC 2 prep, every agent is trained for one job and does it professionally. Filter by
                department, or let the Guide pick your crew.
              </p>
              <Button size="lg" className="mt-5" onClick={() => onOpenDirectory('all')}>
                View all {ROSTER_TOTAL} agents <ArrowRight className="h-4 w-4" />
              </Button>
            </>
          }
        />

        {/* Number tickers */}
        <BlurFade delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 border-y border-border md:mt-20 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.key}
                className={cn(
                  'border-border py-6 md:py-8',
                  i % 2 === 1 ? 'border-l pl-5 md:pl-6' : 'pr-5 md:pr-6',
                  i >= 2 && 'border-t md:border-t-0',
                  i === 2 && 'md:border-l md:pl-6',
                  i === 0 && 'md:pl-0'
                )}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-4xl font-semibold leading-none tracking-[-0.03em] text-foreground md:text-5xl">
                  {stat.value}
                </dd>
                <dd className="mt-2.5 text-sm text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>

        {/* Ticker + filters */}
        <BlurFade delay={0.12} className="mt-12 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <NowBoarding />
            <p className="hidden text-xs text-subtle md:block">Hover a row to pause · click any boarding pass to inspect</p>
          </div>
          <DepartmentChips
            active={activeDept}
            onChange={setActiveDept}
            className="no-scrollbar -mx-6 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          />
        </BlurFade>
      </Container>

      {/* Full-bleed boarding-pass marquee */}
      <div className="relative mt-6 sm:mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeDept}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <Marquee pauseOnHover duration={`${rows[0].length * 4.4}s`} className="px-0 py-3">
              {rows[0].map((agent) => (
                <BoardingPassCard
                  key={agent.id}
                  agent={agent}
                  onClick={() => onSelectAgent(agent)}
                  className="w-[288px] flex-shrink-0 sm:w-[318px]"
                />
              ))}
            </Marquee>
            <Marquee pauseOnHover reverse duration={`${rows[1].length * 5.2}s`} className="px-0 py-3">
              {rows[1].map((agent) => (
                <BoardingPassCard
                  key={agent.id}
                  agent={agent}
                  onClick={() => onSelectAgent(agent)}
                  className="w-[288px] flex-shrink-0 sm:w-[318px]"
                />
              ))}
            </Marquee>
          </motion.div>
        </AnimatePresence>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent sm:w-40" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent sm:w-40" />
      </div>

      <Container className="relative mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-subtle">
          {activeMeta
            ? `Showing ${shownCount} of ${DEPT_COUNTS[activeMeta.id] ?? 0} ${activeMeta.name} agents`
            : `A rotating sample from all ${ROSTER_TOTAL} agents`}
        </p>
        <Button variant="link" onClick={() => onOpenDirectory(activeDept)} className="text-sm font-semibold">
          {activeMeta ? `Open the ${activeMeta.short} cabin` : 'Browse the full manifest'}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Container>

      {/* Ask the Guide + crew manifest */}
      <Container className="relative mt-16 grid grid-cols-1 items-stretch gap-6 md:mt-20 lg:grid-cols-12 lg:gap-8">
        <AskTheGuide className="lg:col-span-7" onSelectAgent={onSelectAgent} onOpenDirectory={onOpenDirectory} />

        <BlurFade delay={0.12} className="lg:col-span-5">
          <MagicCard className="h-full rounded-2xl border border-border bg-surface" contentClassName="flex flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardEyebrow>Crew manifest</CardEyebrow>
                <CardTitle className="mt-1.5">
                  {ROSTER_TOTAL} agents across {DEPARTMENTS.length} departments
                </CardTitle>
              </div>
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-border-strong text-brand-orange">
                <Plane className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <ul ref={manifestRef} className="mt-6 flex-1 space-y-3">
              {topManifest.map((dept, i) => {
                const count = DEPT_COUNTS[dept.id] ?? 0;
                const Icon = dept.icon;
                return (
                  <li key={dept.id}>
                    <button
                      type="button"
                      onClick={() => onOpenDirectory(dept.id)}
                      className="group w-full cursor-pointer rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2 text-[13px] font-semibold text-foreground transition-colors group-hover:text-brand-orange">
                          <Icon className="h-3.5 w-3.5 text-muted group-hover:text-brand-orange" aria-hidden="true" />
                          {dept.name}
                        </span>
                        <span className="text-xs font-bold tabular-nums text-muted">{count}</span>
                      </span>
                      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                        <motion.span
                          className="block h-full rounded-full bg-brand-gradient"
                          style={{ width: `${(count / maxCount) * 100}%`, originX: 0 }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: manifestInView ? 1 : 0 }}
                          transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: EASE }}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 text-xs leading-relaxed text-subtle">
              Plus {restManifest.map((d) => d.short).join(', ')}.
            </p>

            <Button size="lg" className="mt-5 w-full" onClick={() => onOpenDirectory('all')}>
              View all {ROSTER_TOTAL} agents <ArrowRight className="h-4 w-4" />
            </Button>
          </MagicCard>
        </BlurFade>
      </Container>
    </section>
  );
}
