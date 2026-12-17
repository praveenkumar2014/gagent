import { motion } from 'framer-motion';

const FILL = '#141418';
const FILL_DEEP = '#0e0e11';
const LINE = 'rgba(255,255,255,0.2)';
const HATCH = 'rgba(255,255,255,0.08)';

/** Night clouds with a sunset-orange rim light, drifting behind the fuselage. */
export function ParallaxClouds() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-full z-0 h-[210px] select-none overflow-visible sm:h-[240px] md:h-[280px]"
      aria-hidden="true"
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="cloud-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF7A21" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FF3131" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
          </linearGradient>
        </defs>
      </svg>

      {/* Primary cluster peeking up behind the left fuselage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, x: [0, 18, 0, -14, 0] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.25 },
          y: { duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
          x: { duration: 28, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -bottom-[28px] -left-12 w-[320px] sm:-bottom-[36px] sm:-left-6 sm:w-[440px] md:left-0 md:w-[560px] lg:w-[620px]"
      >
        <svg viewBox="0 0 640 220" fill="none" className="block h-auto w-full">
          <path
            d="M24 218C18 184 36 148 70 138C78 96 116 68 160 74C184 30 236 10 286 28C314 6 360 4 394 26C426 46 444 82 438 118C476 114 514 136 526 172C544 176 566 190 578 218H24Z"
            fill={FILL}
            stroke="url(#cloud-rim)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M72 184H246M282 174H456M116 154H198M344 128H418M462 164H526"
            stroke={HATCH}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <g stroke={LINE} strokeWidth="1.3" strokeLinecap="round">
            <path d="M160 74C180 78 198 92 204 112" />
            <path d="M286 28C302 36 312 52 314 70" />
            <path d="M384 62C400 62 416 72 424 88" />
            <path d="M108 134C124 128 142 132 154 144" />
          </g>
          <g stroke="rgba(255,122,33,0.35)" strokeWidth="1" strokeLinecap="round">
            <line x1="205" y1="56" x2="222" y2="42" />
            <line x1="218" y1="62" x2="236" y2="46" />
            <line x1="336" y1="44" x2="352" y2="32" />
          </g>
        </svg>
      </motion.div>

      {/* Foreground ribbon */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: [0, -16, 0, 20, 0] }}
        transition={{
          opacity: { duration: 1, delay: 0.35 },
          x: { duration: 36, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -bottom-[14px] left-[18%] w-[180px] sm:left-[22%] sm:w-[250px] md:w-[300px]"
      >
        <svg viewBox="0 0 340 100" fill="none" className="block h-auto w-full">
          <path
            d="M12 98C14 72 34 54 60 54C70 28 98 12 130 18C154 4 190 6 212 26C234 22 258 34 266 56C292 54 318 70 326 98H12Z"
            fill={FILL_DEEP}
            stroke="url(#cloud-rim)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M58 76H138M174 70H246M266 80H304" stroke={HATCH} strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Distant right wisp */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85, x: [0, -14, 0, 10, 0] }}
        transition={{
          opacity: { duration: 1.1, delay: 0.45 },
          x: { duration: 32, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -bottom-[22px] -right-10 hidden w-[280px] md:block lg:w-[340px]"
      >
        <svg viewBox="0 0 360 110" fill="none" className="block h-auto w-full">
          <path
            d="M16 108C26 80 52 62 82 64C102 38 140 28 176 40C200 14 246 12 278 34C302 38 326 54 338 80C350 84 356 94 358 108H16Z"
            fill={FILL}
            stroke="url(#cloud-rim)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M84 82H196M228 70H304" stroke={HATCH} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  );
}
