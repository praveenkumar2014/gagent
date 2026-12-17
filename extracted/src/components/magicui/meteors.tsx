import * as React from 'react';
import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}

/** Magic UI meteors — brand-tinted shooting stars for the night sky. */
export function Meteors({
  number = 16,
  minDelay = 0.2,
  maxDelay = 4,
  minDuration = 3,
  maxDuration = 9,
  angle = 215,
  className,
}: MeteorsProps) {
  const [styles, setStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    const width = window.innerWidth;
    setStyles(
      Array.from({ length: number }).map(
        () =>
          ({
            '--angle': `${-angle}deg`,
            top: `${Math.floor(Math.random() * 30) - 10}%`,
            left: `${Math.floor(Math.random() * width)}px`,
            animationDelay: `${Math.random() * (maxDelay - minDelay) + minDelay}s`,
            animationDuration: `${Math.floor(Math.random() * (maxDuration - minDuration) + minDuration)}s`,
          }) as React.CSSProperties
      )
    );
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle]);

  return (
    <>
      {styles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={cn(
            'pointer-events-none absolute size-[3px] rotate-[var(--angle)] animate-meteor rounded-full bg-[#ffd0b0] shadow-[0_0_6px_2px_rgba(255,122,33,0.55)]',
            className
          )}
        >
          <span className="pointer-events-none absolute top-1/2 -z-10 h-px w-[70px] -translate-y-1/2 bg-gradient-to-r from-brand-orange to-transparent" />
        </span>
      ))}
    </>
  );
}
