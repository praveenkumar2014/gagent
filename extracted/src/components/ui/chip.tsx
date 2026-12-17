import * as React from 'react';
import { cn } from '@/utils/cn';

export interface ChipProps extends React.ComponentProps<'button'> {
  active?: boolean;
}

/** Toggleable filter pill. */
export function Chip({ active = false, className, type = 'button', ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        'inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap cursor-pointer outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:h-3.5 [&_svg]:w-3.5',
        active
          ? 'border-transparent bg-brand-gradient text-white shadow-[0_6px_18px_-8px_rgba(255,64,40,0.8)]'
          : 'border-border bg-white/[0.02] text-foreground/85 hover:border-white/25 hover:text-foreground',
        className
      )}
      {...props}
    />
  );
}
