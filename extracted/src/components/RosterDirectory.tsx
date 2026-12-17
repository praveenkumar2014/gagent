import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ChevronDown, Search, X } from 'lucide-react';
import type { AgentProfile } from '../data/agents';
import { DEPT_BY_ID, ROSTER_ALL, ROSTER_TOTAL, searchRoster, sortAgents, tokenize, type SortKey } from '../data/roster';
import { Button, Container, Eyebrow, Input } from '@/components/ui';
import { BoardingPassCard } from './BoardingPassCard';
import { DepartmentChips } from './DepartmentChips';
import { GuidesoftMonogram } from './GuidesoftLogo';

const BATCH = 48;
const EASE = [0.22, 1, 0.36, 1] as const;

const SORTS: Array<{ id: SortKey; label: string }> = [
  { id: 'match', label: 'Best match' },
  { id: 'seat', label: 'Seat number' },
  { id: 'rating', label: 'Top rated' },
  { id: 'tasks', label: 'Most tasks completed' },
  { id: 'az', label: 'Role A–Z' },
];

interface RosterDirectoryProps {
  open: boolean;
  initialDepartment: string;
  initialQuery: string;
  onClose: () => void;
  onSelectAgent: (agent: AgentProfile) => void;
  escDisabled?: boolean;
}

export function RosterDirectory({
  open,
  initialDepartment,
  initialQuery,
  onClose,
  onSelectAgent,
  escDisabled = false,
}: RosterDirectoryProps) {
  const [dept, setDept] = useState(initialDepartment);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortKey>(initialQuery ? 'match' : 'seat');
  const [visible, setVisible] = useState(BATCH);
  const [showTop, setShowTop] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    if (!open) return;
    setDept(initialDepartment);
    setQuery(initialQuery);
    setSort(initialQuery ? 'match' : 'seat');
    setVisible(BATCH);
    if (window.matchMedia('(min-width: 768px)').matches) {
      window.setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 450);
    }
  }, [open, initialDepartment, initialQuery]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !escDisabled) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, escDisabled, onClose]);

  const hasQuery = tokenize(deferredQuery).length > 0;

  const results = useMemo(() => {
    let list = dept === 'all' ? ROSTER_ALL : ROSTER_ALL.filter((a) => a.departmentId === dept);
    if (hasQuery) list = searchRoster(list, deferredQuery);
    const effective = sort === 'match' ? (hasQuery ? null : 'seat') : sort;
    return effective ? sortAgents(list, effective) : list;
  }, [dept, deferredQuery, hasQuery, sort]);

  useEffect(() => {
    setVisible(BATCH);
    scrollRef.current?.scrollTo({ top: 0 });
  }, [dept, deferredQuery, sort]);

  useEffect(() => {
    if (!open) return;
    const target = sentinelRef.current;
    const root = scrollRef.current;
    if (!target || !root) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible((v) => (v < results.length ? Math.min(v + BATCH, results.length) : v));
        }
      },
      { root, rootMargin: '0px 0px 700px 0px' }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [open, results.length, visible]);

  const heading = hasQuery
    ? `Results for “${deferredQuery.trim()}”`
    : dept === 'all'
      ? 'Every agent on board'
      : `${DEPT_BY_ID[dept]?.name ?? 'Department'} cabin`;

  const shown = Math.min(visible, results.length);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="roster-directory"
          ref={scrollRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="directory-title"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.5, ease: EASE }}
          onScroll={(e) => setShowTop(e.currentTarget.scrollTop > 900)}
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-background"
        >
          {/* Sticky control bar */}
          <div className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
            <div className="h-1 bg-brand-gradient" />
            <Container className="px-5 pb-3 pt-4">
              <div className="flex items-center gap-3 sm:gap-5">
                <div className="hidden flex-shrink-0 items-center gap-3 md:flex">
                  <GuidesoftMonogram className="h-8 w-8 text-white" />
                  <div className="leading-tight">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-orange">Crew manifest</p>
                    <p className="text-[15px] font-semibold tabular-nums text-foreground">{ROSTER_TOTAL} agents aboard</p>
                  </div>
                </div>

                <Input
                  ref={searchRef}
                  type="search"
                  wrapperClassName="min-w-0 flex-1"
                  icon={<Search />}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (e.target.value && sort === 'seat') setSort('match');
                  }}
                  placeholder="Search 800+ agents — role, skill, industry…"
                  aria-label="Search agents by role, skill or industry"
                />

                <label className="relative hidden flex-shrink-0 sm:block">
                  <span className="sr-only">Sort agents</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="h-11 cursor-pointer appearance-none rounded-full border border-border bg-surface pl-4 pr-9 text-sm font-medium text-foreground outline-none transition-colors hover:border-border-strong focus:border-brand-orange/70"
                  >
                    {SORTS.map((s) => (
                      <option key={s.id} value={s.id} className="bg-surface">
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                </label>

                <Button variant="outline" size="icon" onClick={onClose} aria-label="Close agent directory">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <DepartmentChips
                active={dept}
                onChange={setDept}
                className="no-scrollbar -mx-5 mt-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8"
              />
            </Container>
          </div>

          {/* Results */}
          <Container className="px-5 py-7 sm:py-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <Eyebrow className="mb-1">The full roster</Eyebrow>
                <h2 id="directory-title" className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl">
                  {heading}
                </h2>
              </div>
              <p className="text-xs font-semibold tabular-nums text-subtle">
                Showing {shown} of {results.length}
              </p>
            </div>

            {results.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-lg rounded-2xl border border-dashed border-white/15 px-6 py-12 text-center"
              >
                <p className="text-lg font-semibold text-foreground">No agents match that yet.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Try a broader word like “design”, “cloud” or “course” — or clear the filters to see every agent.
                </p>
                <Button
                  className="mt-5"
                  onClick={() => {
                    setQuery('');
                    setDept('all');
                    setSort('seat');
                  }}
                >
                  Clear filters
                </Button>
              </motion.div>
            ) : (
              <div key={`${dept}|${deferredQuery}|${sort}`} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {results.slice(0, visible).map((agent, i) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.38, delay: Math.min(i % BATCH, 20) * 0.022, ease: EASE }}
                  >
                    <BoardingPassCard agent={agent} onClick={() => onSelectAgent(agent)} className="w-full" />
                  </motion.div>
                ))}
              </div>
            )}

            <div ref={sentinelRef} className="h-px w-full" aria-hidden="true" />

            {visible < results.length && (
              <div className="mt-10 flex justify-center">
                <Button variant="outline" size="lg" onClick={() => setVisible((v) => Math.min(v + BATCH, results.length))}>
                  Load more agents
                  <span className="text-xs font-bold tabular-nums text-subtle">{results.length - visible} left</span>
                </Button>
              </div>
            )}

            {visible >= results.length && results.length > 0 && (
              <p className="mt-12 text-center text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
                That’s the whole crew for this filter · {results.length} agents
              </p>
            )}
          </Container>

          <AnimatePresence>
            {showTop && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top of directory"
                className="fixed bottom-6 right-6 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-brand-gradient text-white shadow-[0_10px_30px_-8px_rgba(255,64,40,0.8)]"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
