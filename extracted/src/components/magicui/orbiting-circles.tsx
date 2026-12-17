import * as React from 'react';
import { cn } from '@/utils/cn';

interface OrbitingCirclesProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  /** Seconds per revolution */
  duration?: number;
  radius?: number;
  path?: boolean;
  iconSize?: number;
}

/** Magic UI orbiting circles — children evenly spaced on a rotating orbit. */
export function OrbitingCircles({
  children,
  className,
  reverse = false,
  duration = 24,
  radius = 120,
  path = true,
  iconSize = 32,
}: OrbitingCirclesProps) {
  const count = React.Children.count(children);
  return (
    <>
      {path && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
          <circle cx="50%" cy="50%" r={radius} fill="none" className="stroke-white/10" strokeDasharray="3 5" />
        </svg>
      )}
      {React.Children.map(children, (child, index) => (
        <div
          style={
            {
              '--duration': duration,
              '--radius': radius,
              '--angle': (360 / count) * index,
              '--icon-size': `${iconSize}px`,
            } as React.CSSProperties
          }
          className={cn(
            'absolute flex size-[var(--icon-size)] transform-gpu animate-orbit items-center justify-center rounded-full',
            reverse && '[animation-direction:reverse]',
            className
          )}
        >
          {child}
        </div>
      ))}
    </>
  );
}
