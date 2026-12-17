import React from 'react';
import { cn } from '@/utils/cn';
import type { AgentProfile } from '../data/agents';
import { InkAvatar } from './InkAvatar';

type WindowSize = 'xs' | 'sm' | 'md' | 'lg';

const FRAME: Record<WindowSize, { outer: string; inner: string }> = {
  xs: { outer: 'rounded-[14px] p-[2px] border-[1.5px]', inner: 'rounded-[11px] border-[1.25px]' },
  sm: { outer: 'rounded-[19px] p-[3px] border-[1.5px]', inner: 'rounded-[16px] border-[1.5px]' },
  md: { outer: 'rounded-[32px] p-[4px] border-[2px]', inner: 'rounded-[27px] border-[2px]' },
  lg: { outer: 'rounded-[44px] p-[5px] border-[2px]', inner: 'rounded-[38px] border-[2px]' },
};

const GLARE =
  'linear-gradient(125deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.7) 18%, transparent 18.5%, transparent 25%, rgba(255,255,255,0.38) 25.5%, rgba(255,255,255,0.38) 31%, transparent 31.5%)';

interface AgentWindowProps {
  agent: AgentProfile;
  size?: WindowSize;
  className?: string;
  /** Force the highlighted (brand) frame */
  active?: boolean;
}

/**
 * Double-bezel airplane window: dark frame, lit cabin glass, ink portrait inside.
 * Place inside an element with the `group` class to get the hover highlight + zoom.
 */
export const AgentWindow = React.memo(function AgentWindow({
  agent,
  size = 'md',
  className = '',
  active = false,
}: AgentWindowProps) {
  const frame = FRAME[size];

  return (
    <div
      className={cn(
        'aspect-[0.76] bg-surface transition-[border-color,box-shadow] duration-300',
        frame.outer,
        active
          ? 'border-brand-orange shadow-[0_0_26px_-6px_rgba(255,98,33,0.65)]'
          : 'border-white/25 group-hover:border-brand-orange group-hover:shadow-[0_0_26px_-6px_rgba(255,98,33,0.65)] group-focus-visible:border-brand-orange',
        className
      )}
    >
      <div
        className={cn(
          'relative h-full w-full overflow-hidden transition-colors duration-300',
          frame.inner,
          active ? 'border-brand-red' : 'border-white/45 group-hover:border-brand-red'
        )}
        style={{ backgroundColor: agent.windowTint }}
      >
        {agent.image ? (
          <img
            src={agent.image}
            alt=""
            loading="lazy"
            draggable={false}
            className="ink-multiply h-full w-full scale-[1.06] object-cover transition-transform duration-300 group-hover:scale-[1.14]"
            style={{ objectPosition: agent.objectPosition ?? 'center 22%' }}
          />
        ) : agent.avatar ? (
          <InkAvatar
            traits={agent.avatar}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.08]"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{ backgroundImage: GLARE }}
        />
      </div>
    </div>
  );
});
