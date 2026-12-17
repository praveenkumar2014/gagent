import * as React from 'react';
import { useId } from 'react';
import { cn } from '@/utils/cn';

interface DotPatternProps extends React.ComponentProps<'svg'> {
  width?: number;
  height?: number;
  cx?: number;
  cy?: number;
  cr?: number;
}

/** Magic UI dot pattern — SVG dot grid background (mask it for a vignette). */
export function DotPattern({
  width = 22,
  height = 22,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  ...props
}: DotPatternProps) {
  const id = `dots-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full fill-white/[0.09]', className)}
      {...props}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
          <circle cx={cx} cy={cy} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}
