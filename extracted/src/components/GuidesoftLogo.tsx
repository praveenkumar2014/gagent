import React from 'react';

interface GuidesoftLogoProps {
  className?: string;
  /** Adds the "IT SOLUTIONS AND TRAINING CENTER" line underneath */
  showTagline?: boolean;
  title?: string;
}

/**
 * Vector recreation of the official GUIDESOFT lockup:
 * GS split-circle monogram + stencil "GUiDE" wordmark + knocked-out "SOFT" box.
 * Paths are plotted on the original 2000px artboard and inherit `currentColor`,
 * so the logo always matches the ink (#141414) of the design system.
 */
const MONOGRAM_PATHS = [
  // Left half ring (G)
  'M155 117.82A113 113 0 0 0 155 343.18L155 321.1A91 91 0 0 1 155 139.9Z',
  // Right half ring, upper (S top hook)
  'M172 117.82A113 113 0 0 1 274.24 208L251.67 208A91 91 0 0 0 172 139.9Z',
  // Right half ring, lower (S bowl)
  'M276.47 228A113 113 0 0 1 172 343.18L172 321.1A91 91 0 0 0 254.47 228Z',
  // G inner strokes
  'M134 145h21v53h-21Z',
  'M103 228h52v20h-52Z',
  'M134 248h21v70h-21Z',
  // S inner strokes
  'M172 130h21v98h-21Z',
  'M172 228h93v20h-93Z',
  'M172 266h21v64h-21Z',
];

const WORDMARK_PATHS = [
  // G
  'M488.2 152.8A103.5 103.5 0 1 0 488 310.4L488 232L449 232L449 286.8A62 62 0 1 1 465.5 188.3Z',
  // U (with the guiding chevron cut)
  'M517 131V251.5A80.5 80.5 0 0 0 678 251.5V204L638 240V251.5A40.5 40.5 0 0 1 557 251.5V131Z',
  'M638 131H678V162L638 198Z',
  // i
  'M713 97H753V121H713Z',
  'M713 131H753V198L713 162Z',
  'M713 204L753 240V332H713Z',
  // E
  'M979 131H1117V171H1019V212H1086V252H1019V292H1117V332H979Z',
];

const D_PATH =
  'M791 131H852A100.5 100.5 0 0 1 852 332H791Z M831 171H852A60.5 60.5 0 0 1 852 292H831Z';

// Rounded box with S, O, F, T knocked out (even-odd fill keeps letters transparent)
const SOFT_BOX_PATH = [
  'M1167 98H1942A8 8 0 0 1 1950 106V349A8 8 0 0 1 1942 357H1167A8 8 0 0 1 1159 349V106A8 8 0 0 1 1167 98Z',
  'M1347 131H1258A58.5 58.5 0 0 0 1258 248H1297A20 20 0 0 1 1297 288H1211V327H1297A59 59 0 0 0 1297 209H1258A19.5 19.5 0 0 1 1258 170H1347Z',
  'M1372 230.5A101 101 0 1 0 1574 230.5A101 101 0 1 0 1372 230.5Z',
  'M1411 230.5A62 62 0 1 0 1535 230.5A62 62 0 1 0 1411 230.5Z',
  'M1599 131H1736V170H1638V209H1697V248H1638V327H1599Z',
  'M1741 131H1897V170H1838V327H1799V170H1741Z',
].join(' ');

export const GuidesoftMonogram: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="44 111 239 239"
    className={className}
    fill="currentColor"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    {MONOGRAM_PATHS.map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);

export const GuidesoftLogo: React.FC<GuidesoftLogoProps> = ({
  className = 'h-7 w-auto',
  showTagline = false,
  title = 'GUIDESOFT — IT Solutions and Training Center',
}) => {
  return (
    <svg
      viewBox={showTagline ? '44 90 1912 396' : '44 90 1912 274'}
      className={className}
      fill="currentColor"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {MONOGRAM_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
      {WORDMARK_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d={D_PATH} fillRule="evenodd" />
      <path d={SOFT_BOX_PATH} fillRule="evenodd" />
      {showTagline && (
        <text
          x="500"
          y="466"
          fontSize="66"
          fontWeight="700"
          textLength="1450"
          lengthAdjust="spacing"
          fontFamily="'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif"
        >
          IT SOLUTIONS AND TRAINING CENTER
        </text>
      )}
    </svg>
  );
};
