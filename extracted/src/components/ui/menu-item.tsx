import * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  meta?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  className?: string;
}

/** Icon + label + description row used by the mega menu and mobile navigation. */
export function MenuItem({
  icon: Icon,
  label,
  description,
  meta,
  onClick,
  href,
  external,
  className,
}: MenuItemProps) {
  const classes = cn(
    'group/item flex w-full cursor-pointer items-start gap-3 rounded-xl p-2.5 text-left outline-none transition-colors duration-150 hover:bg-white/[0.045] focus-visible:bg-white/[0.06] focus-visible:ring-1 focus-visible:ring-brand-orange/60',
    className
  );

  const body = (
    <>
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-white/[0.03] text-foreground/80 transition-all duration-200 group-hover/item:border-transparent group-hover/item:bg-brand-gradient group-hover/item:text-white group-focus-visible/item:border-transparent group-focus-visible/item:bg-brand-gradient group-focus-visible/item:text-white">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 pt-px">
        <span className="flex items-center gap-2 text-[13.5px] font-semibold leading-tight text-foreground">
          <span className="truncate">{label}</span>
          {meta != null && (
            <span className="text-[10.5px] font-bold tabular-nums text-subtle">{meta}</span>
          )}
        </span>
        {description && <span className="mt-1 block text-xs leading-snug text-muted">{description}</span>}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={classes}
      >
        {body}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {body}
    </button>
  );
}
