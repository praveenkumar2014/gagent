import React, { useId } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * To use the original portrait file instead of the vector illustration,
 * drop it into /public/images (e.g. /public/images/guide-captain.png)
 * and set this constant to its path.
 */
export const GUIDE_PORTRAIT_SRC: string | null = null;

const INK = '#141414';
const PAPER = '#FFFDF8';
const ORANGE = '#FF7A21';

interface GuidePortraitProps {
  className?: string;
  showBadge?: boolean;
}

/** Bold black-ink portrait of "The Guide" — GUIDESOFT's orchestrator / captain agent. */
export const GuidePortrait: React.FC<GuidePortraitProps> = ({
  className = 'w-36',
  showBadge = true,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `guide-clip-${uid}`;
  const ringId = `guide-ring-${uid}`;

  return (
    <div className={`relative aspect-square ${className}`}>
      {GUIDE_PORTRAIT_SRC ? (
        <img
          src={GUIDE_PORTRAIT_SRC}
          alt="The Guide — GUIDESOFT orchestrator agent"
          className="w-full h-full object-contain ink-multiply"
        />
      ) : (
        <svg
          viewBox="0 0 240 240"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Ink portrait of the Guide, GUIDESOFT's orchestrator agent"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id={clipId}>
              <circle cx="120" cy="132" r="94" />
            </clipPath>
            <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF3131" />
              <stop offset="100%" stopColor="#FF7A21" />
            </linearGradient>
          </defs>

          {/* Outer porthole disc + brand ring (keeps the ink hair legible on dark UI) */}
          <circle cx="120" cy="128" r="110" fill={PAPER} stroke={`url(#${ringId})`} strokeWidth="3.5" />
          <circle cx="120" cy="132" r="96" fill={PAPER} />

          {/* Jacket + raised sleeve, clipped to the porthole */}
          <g clipPath={`url(#${clipId})`}>
            <path d="M22 240C28 198 58 178 94 172H146C182 178 212 198 218 240Z" fill={INK} />
            <path
              d="M96 173C99 194 102 214 104 240M144 173C141 194 138 214 136 240"
              fill="none"
              stroke={PAPER}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path d="M101 173L120 199L139 173" fill="none" stroke={PAPER} strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="166" cy="204" r="5.5" fill={ORANGE} stroke={PAPER} strokeWidth="2" />
            <path
              d="M56 240L82 184C88 173 104 170 113 179L121 192L99 240Z"
              fill={INK}
              stroke={PAPER}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M84 190C93 185 104 187 111 194" fill="none" stroke={PAPER} strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Porthole ring */}
          <circle cx="120" cy="132" r="96" fill="none" stroke={INK} strokeWidth="4.5" />

          {/* Neck */}
          <path
            d="M103 146V174C111 180 129 180 137 174V146Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M103 150C111 160 129 160 137 150V158C129 165 111 165 103 158Z" fill={INK} />

          {/* Ear */}
          <path d="M156 102C167 96 171 117 157 122" fill={PAPER} stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M160 106C164 108 163.5 114 159.5 116" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

          {/* Face */}
          <path
            d="M83 100C81 74 97 58 120 58C143 58 159 74 157 100C156 126 145 148 120 152C95 148 84 126 83 100Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="4"
          />

          {/* Wavy hair breaking out of the porthole */}
          <path
            d="M78 108C66 88 70 56 92 44C97 30 118 22 134 30C151 24 171 37 168 57C178 68 174 90 161 100C159 84 151 74 141 70C131 78 109 80 95 74C87 82 81 94 78 108Z"
            fill={INK}
          />
          <path
            d="M96 48C106 40 118 40 126 46M133 37C145 35 155 43 157 53M86 64C90 54 98 50 106 50M141 56C149 58 155 64 157 72M110 32C116 29 124 29 128 32"
            fill="none"
            stroke={PAPER}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Brows + eyes */}
          <path
            d="M93 93C99 88 107 88 113 91M128 91C134 88 142 88 148 93"
            fill="none"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="103" cy="104" rx="3" ry="3.4" fill={INK} />
          <ellipse cx="138" cy="104" rx="3" ry="3.4" fill={INK} />
          <path
            d="M97 102C100 99 106 99 109 102M132 102C135 99 141 99 144 102"
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Rectangular glasses */}
          <g fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
            <rect x="91" y="95" width="24" height="18" rx="5" />
            <rect x="126" y="95" width="24" height="18" rx="5" />
            <path d="M115 102C118 99 123 99 126 102M150 101L158 99M91 101L84 100" />
          </g>

          {/* Nose */}
          <path
            d="M121 107C118 119 116 125 121 127C124 128 127 127 129 125"
            fill="none"
            stroke={INK}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Beard + mouth */}
          <path
            d="M86 114C88 136 100 154 120 155C140 154 152 136 154 114C150 126 144 132 138 133C134 128 106 128 102 133C96 132 90 126 86 114Z"
            fill={INK}
          />
          <path d="M107 136.5C113 140 127 140 133 136.5" fill="none" stroke={PAPER} strokeWidth="3.4" strokeLinecap="round" />
          <path
            d="M90 122l3 2M93 130l3 2M150 122l-3 2M147 130l-3 2"
            stroke={PAPER}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Thinking pose: thumb + fist under the chin */}
          <path
            d="M121 149C129 141 139 137 147 137C149 141 145 145 139 149L129 157Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M88 156C86 147 94 142 102 144L122 148C131 150 133 158 129 164L125 186C123 194 113 198 105 196L97 194C89 192 85 182 87 174Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M95 157C101 154 108 155 112 159M101 168C107 165 114 166 118 170M97 179C103 177 110 178 114 181"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}

      {showBadge && (
        <span className="absolute bottom-[4%] right-[0%] inline-flex items-center gap-1 rounded-full border border-black/70 bg-brand-gradient px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_6px_16px_-6px_rgba(255,64,40,0.9)]">
          <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
          Captain
        </span>
      )}
    </div>
  );
};
