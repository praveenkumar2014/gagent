import * as React from 'react';
import { cn } from '@/utils/cn';

interface MarqueeProps extends React.ComponentProps<'div'> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  vertical?: boolean;
  repeat?: number;
  /** CSS duration for one loop, e.g. "60s" */
  duration?: string;
  /** CSS gap between items, e.g. "1rem" */
  gap?: string;
}

/** Magic UI marquee — seamless infinite scroll of its children. */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  vertical = false,
  repeat = 2,
  duration = '40s',
  gap = '1rem',
  children,
  style,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      style={{ '--duration': duration, '--gap': gap, ...style } as React.CSSProperties}
      className={cn(
        'group/marquee flex overflow-hidden p-2 [gap:var(--gap)]',
        vertical ? 'flex-col' : 'flex-row',
        className
      )}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          inert={i > 0 ? true : undefined}
          aria-hidden={i > 0 ? true : undefined}
          className={cn(
            'flex shrink-0 justify-around [gap:var(--gap)]',
            vertical ? 'animate-marquee-vertical flex-col' : 'animate-marquee flex-row',
            pauseOnHover && 'group-hover/marquee:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
