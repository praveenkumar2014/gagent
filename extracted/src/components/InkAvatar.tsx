import React from 'react';

export type HairStyle =
  | 'crop'
  | 'sidepart'
  | 'curly'
  | 'bun'
  | 'long'
  | 'bob'
  | 'ponytail'
  | 'buzz'
  | 'wavy'
  | 'bald';

export interface AvatarTraits {
  hair: HairStyle;
  hairTone: 'ink' | 'light';
  headwear: 'none' | 'beanie' | 'cap' | 'headphones';
  accentHat: boolean;
  glasses: 'none' | 'round' | 'rect';
  facialHair: 'none' | 'beard' | 'stubble' | 'mustache';
  clothing: 'crew' | 'collar' | 'turtleneck' | 'tie' | 'scarf' | 'hoodie';
  shirt: 'paper' | 'ink' | 'cloud' | 'orange';
  eyes: 'dot' | 'smile';
  mouth: 'smile' | 'neutral' | 'grin';
  earrings: boolean;
  backdrop: 'none' | 'sun' | 'cloud';
  tilt: number;
}

const INK = '#141414';
const PAPER = '#FFFDF8';
const ORANGE = '#FF7A21';
const RED = '#FF3131';
const CLOUD = '#DCE3E8';

const SHIRT_FILL: Record<AvatarTraits['shirt'], string> = {
  paper: PAPER,
  ink: INK,
  cloud: CLOUD,
  orange: ORANGE,
};

const HAIR_FRONT: Partial<Record<HairStyle, string>> = {
  crop: 'M34 56C33 42 41 35.5 50.5 35.5C60 35.5 67.5 42 66 56C64.5 49 59 45.5 51 46C43 46.5 37 49.5 34 56Z',
  sidepart:
    'M34 57C32 42 41 34.5 51.5 35C61.5 35.5 68.5 42.5 66 57C64.5 50.5 61 46.5 56.5 44.5C51.5 47.5 43.5 48.5 37.5 48.5C35.8 51 34.6 54 34 57Z',
  bun: 'M34.5 55C34 43 41.5 37 50 37C58.5 37 66 43 65.5 55C62 47.5 57 44 50 44C43 44 38 47.5 34.5 55Z',
  long: 'M34 57C33.5 43 41 37.5 50 37.5C59 37.5 66.5 43 66 57C63.5 50 58.5 45.5 52 44.5C47 48 40 51 34 57Z',
  bob: 'M34 54C34 43 41 37.5 50 37.5C59 37.5 66 43 66 54C59.5 50.5 40.5 50.5 34 54Z',
  ponytail:
    'M34.5 55C34 43 41.5 37 50 37C58.5 37 66 43 65.5 55C62 47.5 57 44 50 44C43 44 38 47.5 34.5 55Z',
  wavy: 'M33.5 58C29 47 33 37 41.5 34.5C45 30.5 55 30 59.5 34C67.5 35.5 71.5 46 66.5 58C65.5 51 62.5 47 58 45.5C55.5 48.5 49.5 49.5 45 47.5C40.5 49.5 36.5 52.5 33.5 58Z',
};

const HAIR_BACK: Partial<Record<HairStyle, string>> = {
  long: 'M31.5 60C30 41 40 33.5 50 33.5C60 33.5 70 41 68.5 60L71 102C62 107 38 107 29 102Z',
  bob: 'M31 60C30 41 40 34 50 34C60 34 70 41 69 60L70 82C63 86 37 86 30 82Z',
  ponytail: 'M62 47C75 48 79.5 63 75 84C73.5 90 69 92 67 88C70 76 69 62 61.5 54Z',
};

const CURLS: Array<[number, number, number]> = [
  [35.5, 53, 5],
  [37.5, 45.5, 5.5],
  [43, 40, 5.8],
  [50.5, 37.5, 6],
  [58, 40, 5.8],
  [63, 45.5, 5.5],
  [65, 53, 5],
];

const STUBBLE: Array<[number, number]> = [
  [38, 66.5],
  [39.6, 70.2],
  [42.4, 73.4],
  [46, 75.6],
  [50, 76.4],
  [54, 75.6],
  [57.6, 73.4],
  [60.4, 70.2],
  [62, 66.5],
  [44.6, 69.4],
  [55.4, 69.4],
  [48, 72.6],
  [52, 72.6],
];

interface InkAvatarProps {
  traits: AvatarTraits;
  className?: string;
  title?: string;
}

/**
 * Minimalist mid-century ink-line portrait generated from a trait set.
 * Black ink line-art, paper-white skin, cloud gray-blue and burnt orange accents.
 */
export const InkAvatar = React.memo(function InkAvatar({
  traits: t,
  className,
  title,
}: InkAvatarProps) {
  const hairFill = t.hairTone === 'ink' ? INK : PAPER;
  const hairDetail = t.hairTone === 'ink' ? PAPER : INK;
  const shirtFill = SHIRT_FILL[t.shirt];
  const shirtDetail = t.shirt === 'ink' || t.shirt === 'orange' ? PAPER : INK;
  const hatFill = t.accentHat ? ORANGE : INK;
  const hatDetail = t.accentHat ? INK : PAPER;
  const coversHair = t.headwear === 'beanie' || t.headwear === 'cap';
  const back = HAIR_BACK[t.hair];
  const front = HAIR_FRONT[t.hair];
  const strandStyles: HairStyle[] = ['crop', 'sidepart', 'bun', 'ponytail', 'long', 'bob', 'wavy'];

  return (
    <svg
      viewBox="0 0 100 130"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      {title && <title>{title}</title>}

      {/* Backdrop accents seen through the window */}
      {t.backdrop === 'sun' && <circle cx="79" cy="23" r="8.5" fill={RED} />}
      {t.backdrop === 'cloud' && (
        <path
          d="M9 40C9 36 12 34 15.5 35C16.5 30.5 22.5 29 25.5 32.5C28 31 32.5 32.5 32.5 36.5C35 36.5 37 38 37 40Z"
          fill={CLOUD}
          stroke={INK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      )}

      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Hair behind the head (offset to match the head group) */}
        <g transform={`translate(0 5) rotate(${t.tilt} 50 80)`}>
          {t.hair === 'bun' && !coversHair && (
            <circle cx="50" cy="33.5" r="7" fill={hairFill} stroke={INK} strokeWidth="1.8" />
          )}
          {back && <path d={back} fill={hairFill} stroke={INK} strokeWidth="1.8" />}
        </g>

        {/* Shoulders */}
        <path
          d="M12 131C13.5 107 29 96 50 96C71 96 86.5 107 88 131Z"
          fill={shirtFill}
          stroke={INK}
          strokeWidth="2"
        />
        {t.clothing === 'hoodie' && (
          <path
            d="M35 100C38 91 62 91 65 100C60 105 40 105 35 100Z"
            fill={shirtFill}
            stroke={INK}
            strokeWidth="1.8"
          />
        )}

        {/* Neck */}
        <path
          d="M43.5 74V92C47.5 95.5 52.5 95.5 56.5 92V74"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M45 84.5L49 81.5M45 88.5L51 84" stroke={INK} strokeWidth="0.9" opacity="0.3" />

        {/* Clothing details */}
        {t.clothing === 'crew' && (
          <path d="M40.5 96.5C45 102.5 55 102.5 59.5 96.5" fill="none" stroke={INK} strokeWidth="1.8" />
        )}
        {t.clothing === 'hoodie' && (
          <path d="M46.5 102V113M53.5 102V113" stroke={shirtDetail} strokeWidth="1.4" />
        )}
        {t.clothing === 'turtleneck' && (
          <>
            <path
              d="M41.5 85H58.5V97.5C53 100.5 47 100.5 41.5 97.5Z"
              fill={shirtFill}
              stroke={INK}
              strokeWidth="1.8"
            />
            <path
              d="M45 87.5V97.5M50 87.5V98.8M55 87.5V97.5"
              stroke={shirtDetail}
              strokeWidth="0.8"
              opacity="0.5"
            />
          </>
        )}
        {(t.clothing === 'collar' || t.clothing === 'tie') && (
          <>
            {t.clothing === 'tie' && (
              <>
                <path d="M42 95L50 113L58 95Z" fill={PAPER} />
                <path d="M42 95L50 113L58 95" fill="none" stroke={INK} strokeWidth="1.4" />
              </>
            )}
            <path
              d="M43.5 93L50 102L44.5 107L38.5 97.5ZM56.5 93L50 102L55.5 107L61.5 97.5Z"
              fill={PAPER}
              stroke={INK}
              strokeWidth="1.6"
            />
            {t.clothing === 'tie' && (
              <>
                <path d="M48 102H52L53.5 120L50 124L46.5 120Z" fill={RED} stroke={INK} strokeWidth="1.4" />
                <path d="M47.6 100.8H52.4L51.6 104.6H48.4Z" fill={RED} stroke={INK} strokeWidth="1.4" />
              </>
            )}
          </>
        )}
        {t.clothing === 'scarf' && (
          <>
            <path
              d="M39.5 93C44 100 56 100 60.5 93L62 98.5C56 106 44 106 38 98.5Z"
              fill={RED}
              stroke={INK}
              strokeWidth="1.6"
            />
            <path d="M54 102.5L57.5 117.5L52.5 118L50.5 103.5Z" fill={RED} stroke={INK} strokeWidth="1.4" />
          </>
        )}

        {/* Head */}
        <g transform={`translate(0 5) rotate(${t.tilt} 50 80)`}>
          <path d="M34.6 57C29.6 56 29 66.5 34.6 67.6" fill={PAPER} stroke={INK} strokeWidth="1.8" />
          <path d="M65.4 57C70.4 56 71 66.5 65.4 67.6" fill={PAPER} stroke={INK} strokeWidth="1.8" />
          <path
            d="M34 56C34 44 41 39.5 50 39.5C59 39.5 66 44 66 56C66 68 61 78.5 50 78.5C39 78.5 34 68 34 56Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="2"
          />
          <path d="M59.5 64.5L61.7 62.9M60 67.6L62.2 66" stroke={INK} strokeWidth="0.9" opacity="0.35" />

          {/* Hair (front) */}
          {!coversHair && (
            <>
              {t.hair === 'curly' && (
                <>
                  <path
                    d="M36 54C36 44 43 39 50.5 39C58 39 65 44 65 54C61 48 56 46 50.5 46C45 46 40 48 36 54Z"
                    fill={hairFill}
                  />
                  {CURLS.map(([cx, cy, r]) => (
                    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={hairFill} stroke={INK} strokeWidth="1.5" />
                  ))}
                  <path
                    d="M41 43Q43 41 45 43M49 40Q51 38 53 40M56 43Q58 41 60 43"
                    fill="none"
                    stroke={hairDetail}
                    strokeWidth="1"
                    opacity="0.75"
                  />
                </>
              )}
              {t.hair === 'buzz' && (
                <path
                  d="M34.6 53C35.5 43 42 38.2 50 38.2C58 38.2 64.5 43 65.4 53C62 48.5 57 46.5 50 46.5C43 46.5 38 48.5 34.6 53Z"
                  fill={CLOUD}
                  stroke={INK}
                  strokeWidth="1.2"
                  strokeDasharray="1.4 2"
                />
              )}
              {t.hair === 'bald' && (
                <>
                  <path d="M43 44Q47 42 51 42.5" fill="none" stroke={INK} strokeWidth="1" opacity="0.4" />
                  <path
                    d="M34.4 58C34 54 34.6 51.5 36 50M65.6 58C66 54 65.4 51.5 64 50"
                    fill="none"
                    stroke={INK}
                    strokeWidth="2.2"
                  />
                </>
              )}
              {front && <path d={front} fill={hairFill} stroke={INK} strokeWidth="1.8" />}
              {front && t.hairTone === 'light' && strandStyles.includes(t.hair) && (
                <path
                  d="M39.5 47C43.5 42 51 40 57.5 41.5M43.5 44.5C48 42 54 41.8 60.5 44.5"
                  fill="none"
                  stroke={INK}
                  strokeWidth="0.9"
                  opacity="0.55"
                />
              )}
              {t.hair === 'wavy' && t.hairTone === 'ink' && (
                <path
                  d="M42 38.5Q46 35.5 50 37.5M52.5 36.5Q56.5 35 59.5 38"
                  fill="none"
                  stroke={PAPER}
                  strokeWidth="1.1"
                  opacity="0.9"
                />
              )}
              {t.hair === 'sidepart' && (
                <path
                  d="M56.5 44.5C54 41 50 39 46 38.5"
                  fill="none"
                  stroke={hairDetail}
                  strokeWidth="1"
                  opacity="0.7"
                />
              )}
            </>
          )}

          {/* Brows */}
          {t.headwear !== 'cap' && (
            <path
              d="M41 54.6Q44 53.2 47 54.2M53 54.2Q56 53.2 59 54.6"
              fill="none"
              stroke={INK}
              strokeWidth="1.5"
            />
          )}

          {/* Eyes */}
          {t.eyes === 'dot' ? (
            <>
              <ellipse cx="44" cy="59.6" rx="1.45" ry="1.75" fill={INK} />
              <ellipse cx="56" cy="59.6" rx="1.45" ry="1.75" fill={INK} />
            </>
          ) : (
            <path d="M42 60.2Q44 58.4 46 60.2M54 60.2Q56 58.4 58 60.2" fill="none" stroke={INK} strokeWidth="1.5" />
          )}

          {/* Nose */}
          <path d="M50.6 60Q48.6 66 51 66.9" fill="none" stroke={INK} strokeWidth="1.4" />

          {/* Facial hair + mouth */}
          {t.facialHair === 'beard' ? (
            <>
              <path
                d="M34.6 60C35.5 72 41 80.5 50 80.5C59 80.5 64.5 72 65.4 60C63.5 66 60.5 69.5 57 70.5C55 68.6 45 68.6 43 70.5C39.5 69.5 36.5 66 34.6 60Z"
                fill={INK}
              />
              <path d="M46 73.4Q50 75.6 54 73.4" fill="none" stroke={PAPER} strokeWidth="1.5" />
            </>
          ) : (
            <>
              {t.facialHair === 'mustache' && (
                <path
                  d="M44.5 69.6C47 67.6 49 68.4 50 69.4C51 68.4 53 67.6 55.5 69.6C53 70.8 51 70.6 50 70C49 70.6 47 70.8 44.5 69.6Z"
                  fill={INK}
                />
              )}
              {t.facialHair === 'stubble' &&
                STUBBLE.map(([cx, cy]) => (
                  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" fill={INK} opacity="0.55" />
                ))}
              {t.mouth === 'grin' && t.facialHair !== 'mustache' ? (
                <>
                  <path d="M45 71.5Q50 77 55 71.5Z" fill={INK} />
                  <path d="M46.6 72.3H53.4" stroke={PAPER} strokeWidth="0.9" />
                </>
              ) : t.mouth === 'smile' && t.facialHair !== 'mustache' ? (
                <path d="M45.5 71.8Q50 75.2 54.5 71.8" fill="none" stroke={INK} strokeWidth="1.5" />
              ) : (
                <path d="M46.5 72.8Q50 73.8 53.5 72.8" fill="none" stroke={INK} strokeWidth="1.5" />
              )}
            </>
          )}

          {/* Glasses */}
          {t.glasses === 'round' && (
            <g fill="none" stroke={INK} strokeWidth="1.7">
              <circle cx="44" cy="59.6" r="4.8" />
              <circle cx="56" cy="59.6" r="4.8" />
              <path d="M48.8 59.3Q50 58.1 51.2 59.3M39.2 58.7L34.8 57.6M60.8 58.7L65.2 57.6" />
            </g>
          )}
          {t.glasses === 'rect' && (
            <g fill="none" stroke={INK} strokeWidth="1.7">
              <rect x="38.6" y="56" width="10.6" height="7.4" rx="2" />
              <rect x="50.8" y="56" width="10.6" height="7.4" rx="2" />
              <path d="M49.2 58.6H50.8M38.6 58.4L34.8 57.6M61.4 58.4L65.2 57.6" />
            </g>
          )}

          {/* Headwear */}
          {t.headwear === 'beanie' && (
            <>
              <path
                d="M33.5 52C32.5 37 41 30 50 30C59 30 67.5 37 66.5 52Z"
                fill={hatFill}
                stroke={INK}
                strokeWidth="1.8"
              />
              <path
                d="M42 34.5C44 39 44.5 43 44.6 46.4M50 31.5V46M58 34.5C56 39 55.5 43 55.4 46.4"
                fill="none"
                stroke={hatDetail}
                strokeWidth="0.8"
                opacity="0.4"
              />
              <path
                d="M32.5 47.5C44 45 56 45 67.5 47.5L67.5 53.5C56 51.2 44 51.2 32.5 53.5Z"
                fill={hatFill}
                stroke={INK}
                strokeWidth="1.8"
              />
              <path
                d="M36.5 47V52.6M41 46.3V52M45.5 45.9V51.6M50 45.7V51.4M54.5 45.9V51.6M59 46.3V52M63.5 47V52.6"
                stroke={hatDetail}
                strokeWidth="0.8"
                opacity="0.4"
              />
              {!t.accentHat && (
                <path d="M32.7 50.4C44 48 56 48 67.3 50.4" fill="none" stroke={ORANGE} strokeWidth="1.6" />
              )}
            </>
          )}
          {t.headwear === 'cap' && (
            <>
              <path
                d="M34 51C34 39 41.5 33 50 33C58.5 33 66 39 66 51Z"
                fill={t.accentHat ? PAPER : INK}
                stroke={INK}
                strokeWidth="1.8"
              />
              <path
                d="M50 33V50M42.5 35.5C44.5 40 45 45 45 50M57.5 35.5C55.5 40 55 45 55 50"
                fill="none"
                stroke={t.accentHat ? INK : PAPER}
                strokeWidth="0.8"
                opacity="0.4"
              />
              <path
                d="M33.5 49.5C42 54 58 54 66.5 49.5L67.5 53C58 58 42 58 32.5 53Z"
                fill={ORANGE}
                stroke={INK}
                strokeWidth="1.8"
              />
              <circle cx="50" cy="33.3" r="1.8" fill={ORANGE} stroke={INK} strokeWidth="1" />
            </>
          )}
          {t.headwear === 'headphones' && (
            <>
              <path d="M32.4 58C28 24 72 24 67.6 58" fill="none" stroke={INK} strokeWidth="3.2" />
              <rect x="28.2" y="54.5" width="8.2" height="14" rx="3.6" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
              <rect x="63.6" y="54.5" width="8.2" height="14" rx="3.6" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
              <path d="M33 67.5C34.5 74 39 76.8 43.6 76.6" fill="none" stroke={INK} strokeWidth="1.5" />
              <circle cx="44.6" cy="76.5" r="1.7" fill={INK} />
            </>
          )}

          {/* Earrings */}
          {t.earrings && t.headwear !== 'headphones' && (
            <>
              <circle cx="33.4" cy="69.4" r="1.7" fill={ORANGE} stroke={INK} strokeWidth="1" />
              <circle cx="66.6" cy="69.4" r="1.7" fill={ORANGE} stroke={INK} strokeWidth="1" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
});
