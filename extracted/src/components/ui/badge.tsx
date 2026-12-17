import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap transition-colors [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-border bg-white/[0.04] text-foreground',
        brand: 'border-transparent bg-brand-gradient text-white',
        outline: 'border-border-strong bg-transparent text-foreground',
        muted: 'border-transparent bg-white/[0.06] text-muted',
        glow: 'border-brand-orange/35 bg-brand-orange/10 text-brand-orange',
      },
      size: {
        xs: 'px-2 py-px text-[10px] font-bold uppercase tracking-[0.12em]',
        sm: 'px-2.5 py-0.5 text-[11px]',
        md: 'px-3 py-1 text-xs',
      },
    },
    defaultVariants: { variant: 'default', size: 'sm' },
  }
);

export type BadgeProps = React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
