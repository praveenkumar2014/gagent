import * as React from 'react';
import { cn } from '@/utils/cn';
import { BlurFade } from '@/components/magicui/blur-fade';

/** Page-width container used by every section. */
export function Container({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1440px] px-6 sm:px-8', className)} {...props} />;
}

export function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-white/[0.05] px-1.5 font-sans text-[10.5px] font-semibold text-muted',
        className
      )}
      {...props}
    />
  );
}

/** Italic gradient eyebrow line ("AI agents to work for you"). */
export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p className={cn('text-[15px] font-medium italic tracking-[-0.01em] sm:text-base', className)}>
      <span className="text-brand-gradient pr-1">{children}</span>
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  titleId?: string;
  titleClassName?: string;
  as?: 'h1' | 'h2';
  /** Content placed under the title (left column) */
  children?: React.ReactNode;
  /** Content for the right column, aligned to the baseline */
  aside?: React.ReactNode;
  className?: string;
  /** Animate when scrolled into view (false = animate on mount) */
  inView?: boolean;
}

/** Asymmetric editorial heading: eyebrow + headline left, supporting copy right. */
export function SectionHeading({
  eyebrow,
  title,
  titleId,
  titleClassName,
  as = 'h2',
  children,
  aside,
  className,
  inView = true,
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={cn('grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-6', className)}>
      <div className="md:col-span-7 lg:col-span-8">
        {eyebrow && (
          <BlurFade inView={inView} delay={0.04}>
            <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
          </BlurFade>
        )}
        <BlurFade inView={inView} delay={0.12}>
          <Heading
            id={titleId}
            className={cn(
              'text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl',
              titleClassName
            )}
          >
            {title}
          </Heading>
        </BlurFade>
        {children && (
          <BlurFade inView={inView} delay={0.22}>
            <div className="mt-7 sm:mt-8">{children}</div>
          </BlurFade>
        )}
      </div>
      {aside && (
        <BlurFade inView={inView} delay={0.3} className="flex md:col-span-5 md:justify-end lg:col-span-4">
          <div className="max-w-xs">{aside}</div>
        </BlurFade>
      )}
    </div>
  );
}
