import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { AGENT_CREW, type AgentProfile } from '../data/agents';
import { ROSTER_TOTAL } from '../data/roster';
import { Button } from '@/components/ui';
import { ParallaxClouds } from './ParallaxClouds';
import { AgentWindow } from './AgentWindow';

interface AirplaneCrewProps {
  onSelectAgent: (agent: AgentProfile) => void;
  onViewAll: () => void;
}

const RIVETS = Array.from({ length: 72 }, (_, i) => i * 20 + 10);
const SEAMS = [160, 320, 480, 640, 800, 960, 1120, 1280];

/** Full-bleed night-flight fuselage with 9 lit cabin windows (the featured crew). */
export function AirplaneCrew({ onSelectAgent, onViewAll }: AirplaneCrewProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => scrollRef.current?.scrollBy({ left: dir * 220, behavior: 'smooth' });

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / AGENT_CREW.length;
    setActiveIndex(Math.min(AGENT_CREW.length - 1, Math.max(0, Math.round(el.scrollLeft / cardWidth))));
  };

  const activeAgent = AGENT_CREW[activeIndex];

  return (
    <section aria-label="The GUIDESOFT Agent Crew" className="relative mt-auto w-full select-none pt-10 sm:pt-14 md:pt-20">
      {/* Mobile swipe controls */}
      <div className="mb-3 flex items-center justify-between px-6 lg:hidden">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-brand-gradient" />
          Swipe crew ({activeIndex + 1}/9)
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="icon-sm" aria-label="Scroll agents left" onClick={() => scrollByCard(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon-sm" aria-label="Scroll agents right" onClick={() => scrollByCard(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="relative w-full">
        <ParallaxClouds />

        {/* Fuselage */}
        <div className="relative z-30 w-full border-t-2 border-white/25 bg-gradient-to-b from-[#17171b] via-[#101013] to-[#0c0c0e]">
          <div aria-hidden="true" className="absolute inset-x-0 -top-[2px] h-[2px] bg-gradient-to-r from-transparent via-brand-orange/70 to-transparent" />

          {/* Crown rivets */}
          <div className="relative h-[14px] w-full overflow-hidden border-b border-white/10">
            <svg viewBox="0 0 1440 14" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              {RIVETS.map((cx) => (
                <circle key={cx} cx={cx} cy="7" r="1.1" fill="#ffffff" opacity="0.28" />
              ))}
            </svg>
          </div>

          <div className="relative w-full pb-16 pt-10 sm:pb-20 sm:pt-12 md:pb-24 md:pt-14">
            {/* Panel seams */}
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <line x1="0" y1="28" x2="1440" y2="28" stroke="#fff" strokeWidth="0.9" strokeOpacity="0.08" strokeDasharray="6 6" />
              {SEAMS.map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="320" stroke="#fff" strokeWidth="1" strokeOpacity="0.05" />
              ))}
              <path d="M0 16C48 16 74 42 74 88V260" fill="none" stroke="#fff" strokeWidth="0.85" strokeOpacity="0.07" />
              <rect x="1392" y="62" width="36" height="136" rx="10" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.1" strokeDasharray="4 4" />
            </svg>

            {/* Row of 9 cabin windows */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="no-scrollbar relative z-20 mx-auto -mt-16 flex w-full max-w-[1440px] snap-x snap-mandatory items-center gap-4 overflow-x-auto px-6 pb-3 pt-16 sm:gap-5 sm:px-8 lg:-mt-20 lg:justify-between lg:gap-3 lg:overflow-visible lg:px-10 lg:pt-20 xl:gap-4"
            >
              {AGENT_CREW.map((agent, index) => {
                const isHovered = hoveredId === agent.id;
                const edge = index === 0 ? 'left' : index === AGENT_CREW.length - 1 ? 'right' : 'center';
                return (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.28 + index * 0.055, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex max-w-[138px] flex-shrink-0 snap-center flex-col items-center lg:min-w-0 lg:flex-1"
                  >
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className={cn(
                            'pointer-events-none absolute bottom-[calc(100%+16px)] z-50 hidden w-[240px] lg:block',
                            edge === 'left' ? 'left-0' : edge === 'right' ? 'right-0' : 'left-1/2 -translate-x-1/2'
                          )}
                        >
                          <div className="relative overflow-hidden rounded-xl border border-border-strong bg-surface-2/95 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
                            <div className="absolute inset-x-0 top-0 h-[2px] bg-brand-gradient" />
                            <div className="mb-1 flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-orange">
                                Seat {agent.seat} · {agent.name}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                                Ready
                              </span>
                            </div>
                            <h3 className="mb-1 text-[13px] font-bold leading-snug text-foreground">{agent.role}</h3>
                            <p className="text-[11.5px] leading-relaxed text-muted">{agent.shortDesc}</p>
                          </div>
                          <div
                            className={cn(
                              'absolute -bottom-[6px] h-3 w-3 rotate-45 border-b border-r border-border-strong bg-surface-2',
                              edge === 'left' ? 'left-12' : edge === 'right' ? 'right-12' : 'left-1/2 -translate-x-1/2'
                            )}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="button"
                      onMouseEnter={() => setHoveredId(agent.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(agent.id)}
                      onBlur={() => setHoveredId(null)}
                      onClick={() => onSelectAgent(agent)}
                      aria-label={`Seat ${agent.seat}: ${agent.name} — ${agent.role}. Click to inspect capabilities.`}
                      className="group relative w-[112px] cursor-pointer outline-none sm:w-[122px] lg:w-full lg:max-w-[134px]"
                    >
                      <AgentWindow agent={agent} size="lg" active={isHovered} className="w-full" />
                      <div className="mt-2.5 flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em]">
                        <span className={isHovered ? 'text-brand-orange' : 'text-subtle'}>{agent.seat}</span>
                        <span
                          className={cn(
                            'hidden max-w-[82px] truncate font-semibold tracking-[0.04em] transition-colors xl:inline',
                            isHovered ? 'text-foreground' : 'text-subtle'
                          )}
                        >
                          {agent.role.split(' ')[0]}
                        </span>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile caption (avoids tooltip clipping) */}
            <div className="mt-3 px-6 lg:hidden">
              {activeAgent && (
                <button
                  type="button"
                  onClick={() => onSelectAgent(activeAgent)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3 text-left"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-orange">
                      Seat {activeAgent.seat} · {activeAgent.name}
                    </p>
                    <p className="text-sm font-bold text-foreground">{activeAgent.role}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted">{activeAgent.shortDesc}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-foreground" />
                </button>
              )}
            </div>

            {/* Belly rivets */}
            <div className="pointer-events-none absolute inset-x-0 bottom-5 h-[12px]">
              <svg viewBox="0 0 1440 12" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
                <line x1="0" y1="2" x2="1440" y2="2" stroke="#fff" strokeWidth="1" strokeOpacity="0.12" />
                {RIVETS.map((cx) => (
                  <circle key={cx} cx={cx} cy="8" r="1.15" fill="#fff" opacity="0.25" />
                ))}
              </svg>
            </div>

            {/* Wing & engine fairing */}
            <div
              className="pointer-events-none absolute -bottom-[2px] left-1/2 z-30 w-[540px] max-w-[96vw] -translate-x-1/2 sm:w-[680px] md:w-[820px]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 820 82" fill="none" className="block h-auto w-full">
                <defs>
                  <linearGradient id="wing-trim" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FF3131" />
                    <stop offset="100%" stopColor="#FF7A21" />
                  </linearGradient>
                </defs>
                <path d="M20 82C86 38 190 18 320 18H560C676 18 756 44 800 82H20Z" fill="#141417" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinejoin="round" />
                <path d="M68 78C128 46 214 30 326 30H556C652 30 722 48 764 78H68Z" fill="#1c1c21" opacity="0.8" />
                <path d="M174 82C220 48 292 34 404 34H580C660 34 714 52 746 82" stroke="rgba(255,255,255,0.3)" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M254 58H588" stroke="url(#wing-trim)" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M368 82V50C368 41.163 375.163 34 384 34H478C486.837 34 494 41.163 494 50V82" fill="#141417" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                <line x1="398" y1="34" x2="398" y2="82" stroke="#fff" strokeWidth="1.1" strokeOpacity="0.15" />
                <line x1="464" y1="34" x2="464" y2="82" stroke="#fff" strokeWidth="1.1" strokeOpacity="0.15" />
                <circle cx="431" cy="58" r="2.6" fill="#FF7A21" />
                <g fill="#fff" opacity="0.35">
                  {[290, 322, 352, 514, 546, 578].map((cx) => (
                    <circle key={cx} cx={cx} cy="44" r="1.2" />
                  ))}
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Red → orange horizon band */}
        <div className="relative z-20 flex h-[22px] w-full items-center justify-between overflow-hidden border-t-2 border-black bg-gradient-to-r from-brand-red via-brand-ember to-brand-orange px-6 sm:h-[26px] sm:px-10 md:h-[30px]">
          <div className="hidden items-center gap-4 text-[10px] font-bold uppercase tracking-[0.18em] text-black/80 sm:flex">
            <span>GUIDESOFT · GUIDEITSOL.COM</span>
            <span className="opacity-50">/</span>
            <span>AGENT CREW v3.0</span>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="group mx-auto inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-black outline-none focus-visible:underline sm:mx-0"
          >
            <span className="opacity-80">9 of {ROSTER_TOTAL} agents on this flight ·</span>
            <span className="underline decoration-[1.5px] underline-offset-2">View all</span>
            <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
