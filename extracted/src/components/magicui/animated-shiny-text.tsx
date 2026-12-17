import * as React from 'react';
import { cn } from '@/utils/cn';

interface AnimatedShinyTextProps extends React.ComponentProps<'span'> {
  shimmerWidth?: number;
}

/** Magic UI shiny text — a light sweep passing across muted text. */
export function AnimatedShinyText({ children, className, shimmerWidth = 100, ...props }: AnimatedShinyTextProps) {
  return (
    <span
      style={{ '--shiny-width': `${shimmerWidth}px` } as React.CSSProperties}
      className={cn(
        'text-muted',
        'animate-shiny-text bg-clip-text bg-no-repeat [background-position:0_0] [background-size:var(--shiny-width)_100%] [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]',
        'bg-gradient-to-r from-transparent via-white/90 via-50% to-transparent',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
