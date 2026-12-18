import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedGradientTextProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

/** Brand gradient that slides horizontally forever (CSS keyframes, no JS). */
export function AnimatedGradientText({ children, className, speed = 6 }: AnimatedGradientTextProps) {
  return (
    <span
      className={cn('inline-block bg-clip-text text-transparent', className)}
      style={{
        backgroundImage:
          'linear-gradient(90deg, var(--color-brand-red), var(--color-brand-orange), var(--color-brand-red))',
        backgroundSize: '200% 100%',
        animation: `gs-gradient-slide ${speed}s linear infinite`,
        WebkitBackgroundClip: 'text',
      }}
    >
      {children}
    </span>
  );
}
