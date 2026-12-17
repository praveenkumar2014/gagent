import * as React from 'react';
import { useRef } from 'react';
import { motion, useInView, type UseInViewOptions, type Variants } from 'framer-motion';

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  /** Wait until scrolled into view (false = animate on mount) */
  inView?: boolean;
  inViewMargin?: UseInViewOptions['margin'];
  blur?: string;
}

/** Magic UI blur-fade — fade, rise and un-blur on enter. */
export function BlurFade({
  children,
  className,
  duration = 0.5,
  delay = 0,
  offset = 12,
  direction = 'up',
  inView = true,
  inViewMargin = '-60px',
  blur = '6px',
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: inViewMargin });
  const visible = !inView || seen;
  const start = direction === 'right' || direction === 'down' ? -offset : offset;
  const horizontal = direction === 'left' || direction === 'right';

  const variants: Variants = {
    hidden: horizontal
      ? { x: start, opacity: 0, filter: `blur(${blur})` }
      : { y: start, opacity: 0, filter: `blur(${blur})` },
    visible: horizontal
      ? { x: 0, opacity: 1, filter: 'blur(0px)' }
      : { y: 0, opacity: 1, filter: 'blur(0px)' },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ delay: 0.04 + delay, duration, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
