import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

export const buttonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 cursor-pointer select-none outline-none disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        brand:
          'bg-brand-gradient text-white shadow-[0_8px_24px_-10px_rgba(255,64,40,0.75)] hover:brightness-110 hover:shadow-[0_12px_32px_-10px_rgba(255,64,40,0.9)] active:brightness-95',
        default: 'bg-foreground text-background hover:bg-white',
        secondary:
          'border border-border bg-surface-2 text-foreground hover:border-border-strong hover:bg-surface-3',
        outline:
          'border border-border-strong bg-transparent text-foreground hover:border-white/40 hover:bg-white/[0.04]',
        ghost: 'text-foreground/90 hover:bg-white/[0.06] hover:text-foreground',
        link: 'rounded-none text-foreground underline decoration-brand-orange decoration-2 underline-offset-[6px] hover:text-brand-orange',
      },
      size: {
        sm: 'h-9 px-4 text-[13px]',
        md: 'h-10 px-5 text-sm',
        lg: 'h-12 px-6 text-sm',
        icon: 'h-10 w-10',
        'icon-sm': 'h-9 w-9',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0' }],
    defaultVariants: { variant: 'brand', size: 'md' },
  }
);

export interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
