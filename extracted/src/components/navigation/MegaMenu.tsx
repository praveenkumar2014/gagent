import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, GraduationCap, LayoutGrid, Star } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { AgentProfile } from '@/data/agents';
import { DEPARTMENTS, DEPT_COUNTS, FEATURED_CREW, ROSTER_TOTAL } from '@/data/roster';
import {
  COMPANY_URL,
  MEGA_MENUS,
  SOLUTIONS_BY_GOAL,
  SOLUTIONS_BY_TEAM,
  TRAINING_TRACKS,
  type MegaMenuId,
  type NavAction,
} from '@/data/navigation';
import { Badge, Button, Container, MenuItem, buttonVariants } from '@/components/ui';
import { MagicCard } from '@/components/magicui';
import { AgentWindow } from '@/components/AgentWindow';
import { GuidePortrait } from '@/components/GuidePortrait';

interface PanelProps {
  onNavigate: (action: NavAction) => void;
  onSelectAgent: (agent: AgentProfile) => void;
}

const PanelLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="px-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-subtle">{children}</p>
);

/* ------------------------------ Agents ------------------------------ */

function AgentsPanel({ onNavigate, onSelectAgent }: PanelProps) {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-8 p-6">
        <div className="mb-3 flex items-center justify-between">
          <PanelLabel>Departments · {DEPARTMENTS.length}</PanelLabel>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'directory' })}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-semibold text-foreground transition-colors hover:text-brand-orange"
          >
            Browse all {ROSTER_TOTAL} agents <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-x-1.5">
          {DEPARTMENTS.map((dept) => (
            <MenuItem
              key={dept.id}
              icon={dept.icon}
              label={dept.name}
              meta={DEPT_COUNTS[dept.id] ?? 0}
              onClick={() => onNavigate({ type: 'directory', department: dept.id })}
              className="items-center py-1.5"
            />
          ))}
          <MenuItem
            icon={LayoutGrid}
            label="All departments"
            meta={ROSTER_TOTAL}
            onClick={() => onNavigate({ type: 'directory' })}
            className="items-center py-1.5"
          />
        </div>
      </div>

      <div className="col-span-4 flex flex-col gap-3 border-l border-border bg-white/[0.015] p-6">
        <PanelLabel>Featured crew</PanelLabel>
        <div className="space-y-0.5">
          {FEATURED_CREW.slice(0, 3).map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={() => onSelectAgent(agent)}
              className="group flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left outline-none transition-colors hover:bg-white/[0.045] focus-visible:bg-white/[0.06]"
            >
              <AgentWindow agent={agent} size="xs" className="w-[38px] flex-shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold text-foreground">{agent.role}</span>
                <span className="block truncate text-xs text-muted">
                  {agent.name} · Seat {agent.seat}
                </span>
              </span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-muted">
                <Star className="h-3 w-3 fill-brand-orange text-brand-orange" />
                5.0
              </span>
            </button>
          ))}
        </div>

        <MagicCard className="mt-auto rounded-xl border border-border bg-surface-2 p-4">
          <div className="flex items-center gap-3">
            <GuidePortrait className="w-14 flex-shrink-0" showBadge={false} />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">Not sure who to hire?</p>
              <p className="text-xs leading-snug text-muted">The Guide routes any task to the right crew.</p>
            </div>
          </div>
          <Button size="sm" className="mt-3 w-full" onClick={() => onNavigate({ type: 'anchor', href: '#guide' })}>
            Ask the Guide <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </MagicCard>
      </div>
    </div>
  );
}

/* ----------------------------- Solutions ---------------------------- */

function SolutionsPanel({ onNavigate }: Pick<PanelProps, 'onNavigate'>) {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-4 border-r border-border p-6">
        <PanelLabel>By team</PanelLabel>
        <div className="mt-3 space-y-0.5">
          {SOLUTIONS_BY_TEAM.map((item) => (
            <MenuItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              description={item.description}
              onClick={() => onNavigate(item.action)}
            />
          ))}
        </div>
      </div>
      <div className="col-span-5 p-6">
        <PanelLabel>By goal</PanelLabel>
        <div className="mt-3 grid grid-cols-2 gap-x-1.5 gap-y-0.5">
          {SOLUTIONS_BY_GOAL.map((item) => (
            <MenuItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              description={item.description}
              onClick={() => onNavigate(item.action)}
            />
          ))}
        </div>
      </div>
      <div className="col-span-3 flex border-l border-border bg-white/[0.015] p-6">
        <MagicCard
          className="w-full rounded-xl border border-border bg-surface-2 p-5"
          contentClassName="flex flex-col"
        >
          <Badge variant="glow" size="xs" className="self-start">
            IT Solutions
          </Badge>
          <p className="mt-3 text-base font-semibold leading-snug text-foreground">
            Custom agents, built for your stack.
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            GUIDESOFT engineers design, integrate and host private agents around your tools and data.
          </p>
          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ size: 'sm' }), 'mt-auto w-full')}
          >
            Talk to GUIDESOFT <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </MagicCard>
      </div>
    </div>
  );
}

/* ------------------------------ Training ---------------------------- */

function TrainingPanel({ onNavigate }: Pick<PanelProps, 'onNavigate'>) {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-8 p-6">
        <div className="mb-3 flex items-center justify-between">
          <PanelLabel>Training tracks · GUIDESOFT Training Center</PanelLabel>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'directory', department: 'training' })}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-semibold text-foreground transition-colors hover:text-brand-orange"
          >
            All {DEPT_COUNTS.training ?? 0} training agents <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5">
          {TRAINING_TRACKS.map((item) => (
            <MenuItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              description={item.description}
              onClick={() => onNavigate(item.action)}
            />
          ))}
        </div>
      </div>
      <div className="col-span-4 flex border-l border-border bg-white/[0.015] p-6">
        <MagicCard
          className="w-full rounded-xl border border-border bg-surface-2 p-5"
          contentClassName="flex flex-col"
        >
          <Badge variant="glow" size="xs" className="self-start">
            <GraduationCap className="h-3 w-3" /> Training Center
          </Badge>
          <p className="mt-3 text-base font-semibold leading-snug text-foreground">
            Learn IT with instructors — and AI tutors on call.
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Course designers, lab instructors and certification coaches support every GUIDESOFT learner,
            day and night.
          </p>
          <div className="mt-auto flex flex-col gap-2 pt-5">
            <Button
              size="sm"
              onClick={() =>
                onNavigate({ type: 'directory', department: 'training', query: 'Certification Coach' })
              }
            >
              Meet certification coaches
            </Button>
            <a
              href={COMPANY_URL}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Visit the Training Center <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </MagicCard>
      </div>
    </div>
  );
}

/* ------------------------------ Menu bar ---------------------------- */

interface MegaMenuProps extends PanelProps {
  onOpenChange?: (open: boolean) => void;
}

const triggerClass =
  'relative inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-medium text-foreground/80 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand-orange';

export function MegaMenu({ onNavigate, onSelectAgent, onOpenChange }: MegaMenuProps) {
  const [active, setActive] = useState<MegaMenuId | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<MegaMenuId, HTMLButtonElement | null>>>({});
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const focusOnOpen = useRef(false);

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };

  const close = useCallback((returnFocusTo?: MegaMenuId | null) => {
    clearTimers();
    setActive(null);
    if (returnFocusTo) triggerRefs.current[returnFocusTo]?.focus();
  }, []);

  const openNow = (id: MegaMenuId, viaKeyboard = false) => {
    clearTimers();
    focusOnOpen.current = viaKeyboard;
    setActive(id);
  };

  const scheduleOpen = (id: MegaMenuId) => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setActive(id), active ? 0 : 90);
  };

  const scheduleClose = () => {
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => setActive(null), 180);
  };

  useEffect(() => {
    onOpenChange?.(active !== null);
  }, [active, onOpenChange]);

  // Move focus into the panel when opened from the keyboard
  useEffect(() => {
    if (!active || !focusOnOpen.current) return;
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
      focusOnOpen.current = false;
    }, 80);
    return () => window.clearTimeout(t);
  }, [active]);

  // Esc closes, outside click closes
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(active);
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [active, close]);

  useEffect(() => () => clearTimers(), []);

  const navigate = (action: NavAction) => {
    close();
    onNavigate(action);
  };
  const selectAgent = (agent: AgentProfile) => {
    close();
    onSelectAgent(agent);
  };

  return (
    <div
      ref={rootRef}
      className="hidden lg:block"
      onMouseLeave={scheduleClose}
      onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      <ul className="flex items-center gap-0.5" aria-label="Main">
        {MEGA_MENUS.map((menu) => {
          const isOpen = active === menu.id;
          return (
            <li key={menu.id}>
              <button
                ref={(el) => {
                  triggerRefs.current[menu.id] = el;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mega-panel-${menu.id}`}
                onMouseEnter={() => scheduleOpen(menu.id)}
                onClick={() => (isOpen ? close() : openNow(menu.id))}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openNow(menu.id, true);
                  }
                }}
                className={cn(triggerClass, isOpen && 'text-foreground')}
              >
                {isOpen && (
                  <motion.span
                    layoutId="mega-pill"
                    className="absolute inset-0 rounded-full border border-border bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{menu.label}</span>
                <ChevronDown
                  className={cn('relative h-3.5 w-3.5 transition-transform duration-200', isOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
            </li>
          );
        })}
        <li>
          <a href={COMPANY_URL} target="_blank" rel="noreferrer" className={triggerClass}>
            Company <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </li>
      </ul>

      {/* Dropdown panel */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="mega-panel"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full pt-2"
          >
            <Container>
              <div
                ref={panelRef}
                id={`mega-panel-${active}`}
                className="relative overflow-hidden rounded-2xl border border-border bg-surface/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl"
              >
                <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-orange/70 to-transparent" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    {active === 'agents' && <AgentsPanel onNavigate={navigate} onSelectAgent={selectAgent} />}
                    {active === 'solutions' && <SolutionsPanel onNavigate={navigate} />}
                    {active === 'training' && <TrainingPanel onNavigate={navigate} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page dim (visual only) */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="mega-overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-0 -z-20 bg-black/60 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
