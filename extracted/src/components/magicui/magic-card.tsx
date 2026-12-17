import * as React from 'react';
import { useCallback } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '@/utils/cn';

interface MagicCardProps extends React.ComponentProps<'div'> {
  gradientSize?: number;
  gradientColor?: string;
  contentClassName?: string;
}

/** Magic UI magic card — a soft brand spotlight that follows the cursor. */
export function MagicCard({
  children,
  className,
  gradientSize = 260,
  gradientColor = 'rgba(255, 85, 38, 0.14)',
  contentClassName,
  ...props
}: MagicCardProps) {
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const { left, top } = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - left);
      mouseY.set(e.clientY - top);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [mouseX, mouseY, gradientSize]);

  const background = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 100%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('group/magic relative overflow-hidden', className)}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/magic:opacity-100"
        style={{ background }}
      />
      <div className={cn('relative h-full', contentClassName)}>{children}</div>
    </div>
  );
}
