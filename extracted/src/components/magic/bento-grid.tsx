import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

/** Motion-staggered grid container. */
export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div className={cn('grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4', className)}>{children}</div>
  );
}

interface BentoCardProps {
  index?: number;
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

/** Single cell: fades up on view, lifts on hover. */
export function BentoCard({ index = 0, title, description, icon, className }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={cn(
        'group relative flex items-start gap-2.5 rounded-xl border border-border bg-white/[0.02] p-3 transition-colors hover:border-border-strong hover:bg-white/[0.04]',
        className
      )}
    >
      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-gradient text-[11px] font-bold tabular-nums text-white">
        {icon ?? index + 1}
      </span>
      <span className="min-w-0">
        <span className="block text-[12.5px] font-bold text-foreground">{title}</span>
        <span className="block text-[11.5px] leading-snug text-muted">{description}</span>
      </span>
    </motion.div>
  );
}
