import * as React from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.ComponentProps<'input'> {
  icon?: React.ReactNode;
  wrapperClassName?: string;
}

export function Input({ className, icon, wrapperClassName, ...props }: InputProps) {
  return (
    <div className={cn('relative flex items-center', wrapperClassName)}>
      {icon && (
        <span
          className="pointer-events-none absolute left-4 flex text-subtle [&_svg]:h-4 [&_svg]:w-4"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      <input
        className={cn(
          'h-11 w-full rounded-full border border-border bg-white/[0.03] px-4 text-sm text-foreground placeholder:text-subtle outline-none transition-colors focus:border-brand-orange/70 focus:bg-white/[0.05]',
          icon ? 'pl-11' : '',
          className
        )}
        {...props}
      />
    </div>
  );
}
