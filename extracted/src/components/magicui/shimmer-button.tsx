import * as React from 'react';
import { cn } from '@/utils/cn';

interface ShimmerButtonProps extends React.ComponentProps<'button'> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
}

/** Magic UI shimmer button — a spark of light orbiting the pill border. */
export function ShimmerButton({
  shimmerColor = '#FF7A21',
  shimmerSize = '0.07em',
  shimmerDuration = '3s',
  borderRadius = '100px',
  background = 'linear-gradient(180deg, #1a1a1d 0%, #0b0b0c 100%)',
  className,
  children,
  type = 'button',
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      type={type}
      style={
        {
          '--spread': '90deg',
          '--shimmer-color': shimmerColor,
          '--radius': borderRadius,
          '--speed': shimmerDuration,
          '--cut': shimmerSize,
          '--bg': background,
        } as React.CSSProperties
      }
      className={cn(
        'group relative z-0 flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap border border-white/10 px-6 py-3 text-sm font-medium text-white [background:var(--bg)] [border-radius:var(--radius)]',
        'transform-gpu outline-none transition-transform duration-300 ease-in-out active:translate-y-px focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
      {...props}
    >
      {/* spark container */}
      <div className="absolute inset-0 -z-30 overflow-visible blur-[2px] [container-type:size]">
        <div className="absolute inset-0 h-[100cqh] animate-shimmer-slide [aspect-ratio:1] [border-radius:0] [mask:none]">
          <div className="absolute -inset-full w-auto rotate-0 animate-spin-around [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
        </div>
      </div>
      {children}
      {/* highlight */}
      <div className="absolute inset-0 size-full rounded-[inherit] shadow-[inset_0_-8px_10px_#ffffff14] transition-all duration-300 ease-in-out group-hover:shadow-[inset_0_-6px_10px_#ffffff30] group-active:shadow-[inset_0_-10px_10px_#ffffff30]" />
      {/* backdrop */}
      <div className="absolute -z-20 [background:var(--bg)] [border-radius:var(--radius)] [inset:var(--cut)]" />
    </button>
  );
}
