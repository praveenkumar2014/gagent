import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { AgentProfile } from '../data/agents';
import { formatTasks } from '../data/roster';
import { AgentWindow } from './AgentWindow';

interface BoardingPassCardProps {
  agent: AgentProfile;
  onClick: () => void;
  className?: string;
  tabIndex?: number;
}

/** Boarding-pass agent card: window portrait, role, focus, rating and a perforated seat stub. */
export const BoardingPassCard = React.memo(function BoardingPassCard({
  agent,
  onClick,
  className = '',
  tabIndex,
}: BoardingPassCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={tabIndex}
      aria-label={`${agent.name}, ${agent.role}${agent.focus ? ` for ${agent.focus}` : ''}. Seat ${agent.seat}. Open profile.`}
      className={cn(
        'group relative block cursor-pointer overflow-hidden rounded-xl border border-border bg-surface text-left outline-none transition-all duration-300',
        'hover:-translate-y-0.5 hover:border-brand-orange/50 hover:bg-surface-2 hover:shadow-[0_18px_40px_-18px_rgba(255,64,40,0.6)]',
        'focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
    >
      <div className="flex items-stretch">
        {/* Ticket body */}
        <div className="flex min-w-0 flex-1 items-center gap-3 p-3">
          <AgentWindow agent={agent} size="sm" className="w-[50px] flex-shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-[9.5px] font-bold uppercase tracking-[0.14em] text-brand-orange">
              {agent.department ?? 'Featured crew'}
            </p>
            <p className="truncate text-[13.5px] font-bold leading-snug text-foreground">{agent.role}</p>
            <p className="truncate text-[11.5px] text-muted">
              {agent.name}
              {agent.focus ? ` · ${agent.focus}` : ''}
            </p>
            <p className="mt-1 flex items-center gap-1 text-[10.5px] font-semibold text-muted">
              <Star className="h-3 w-3 fill-brand-orange text-brand-orange" aria-hidden="true" />
              {(agent.rating ?? 5).toFixed(1)}
              <span className="opacity-40">·</span>
              {formatTasks(agent.tasks)} tasks
            </p>
          </div>
        </div>

        {/* Perforated seat stub */}
        <div className="relative flex w-[70px] flex-shrink-0 flex-col items-center justify-center gap-0.5 border-l border-dashed border-white/15 py-3">
          <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-subtle">Seat</span>
          <span className="text-lg font-bold leading-none tracking-tight text-foreground transition-colors duration-200 group-hover:text-brand-orange">
            {agent.seat}
          </span>
          <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-subtle">{agent.gate ?? 'GS'}</span>
        </div>
      </div>

      {/* Ticket notches */}
      <span
        aria-hidden="true"
        className="absolute -top-[9px] right-[61px] h-[18px] w-[18px] rounded-full border border-border bg-background"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[9px] right-[61px] h-[18px] w-[18px] rounded-full border border-border bg-background"
      />
    </button>
  );
});
