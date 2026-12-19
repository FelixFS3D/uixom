// Vector redraw of the UIXOM logo. The X is built from negative space:
// a chevron on the left whose apex enters the gap between two separate arms on the right.
const X_PATHS = [
  'M0 0H21L58 46Q60 50 58 54L21 100H0L30 54Q32 50 30 46Z',
  'M77 0H100L77 34Q73 39 66 38.5Q58 38 54 31Z',
  'M77 100H100L77 66Q73 61 66 61.5Q58 62 54 69Z',
];

const XGlyph = ({ fill = 'currentColor', transform }) => (
  <g fill={fill} transform={transform}>
    {X_PATHS.map((d, index) => (
      <path key={d} d={d} fill={index === 0 ? fill : '#22D3EE'} />
    ))}
  </g>
);

// Mark only: use for favicon-sized spots, avatars and compact headers.
export const LogoMark = ({ className = '', circle = '#111111', glyph = '#ffffff', title = 'UIXOM' }) => (
  <svg
    viewBox="0 0 100 100"
    role="img"
    aria-label={title}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="50" fill={circle} />
    <XGlyph fill={glyph} transform="translate(13.7 15.5) scale(0.726 0.689)" />
  </svg>
);

// Full wordmark: inherits colour from the surrounding text except for the cyan X.
export const LogoWordmark = ({ className = '', title = 'UIXOM' }) => (
  <svg
    viewBox="0 0 746 161"
    role="img"
    aria-label={title}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17 0V92A52 52 0 0 0 121 92V0"
      fill="none"
      stroke="currentColor"
      strokeWidth="34"
    />
    <rect x="172" y="0" width="33" height="161" fill="currentColor" />
    <XGlyph transform="translate(228 0) scale(1.71 1.61)" />
    <ellipse
      cx="468"
      cy="80.5"
      rx="52"
      ry="63.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="34"
    />
    <polygon
      fill="currentColor"
      points="572,161 572,0 606,0 659,89 712,0 746,0 746,161 712,161 712,57 669,144 649,144 606,57 606,161"
    />
  </svg>
);

const LETTER_VIEWBOXES = {
  U: '0 0 138 161',
  I: '172 0 33 161',
  X: '228 0 171 161',
  O: '399 0 138 161',
  M: '572 0 174 161',
};

export const LogoLetter = ({ letter, className = '' }) => (
  <svg viewBox={LETTER_VIEWBOXES[letter]} aria-hidden="true" className={className} xmlns="http://www.w3.org/2000/svg">
    {letter === 'U' && <path d="M17 0V92A52 52 0 0 0 121 92V0" fill="none" stroke="currentColor" strokeWidth="34" />}
    {letter === 'I' && <rect x="172" y="0" width="33" height="161" fill="currentColor" />}
    {letter === 'X' && <XGlyph transform="translate(228 0) scale(1.71 1.61)" />}
    {letter === 'O' && <ellipse cx="468" cy="80.5" rx="52" ry="63.5" fill="none" stroke="currentColor" strokeWidth="34" />}
    {letter === 'M' && <polygon fill="currentColor" points="572,161 572,0 606,0 659,89 712,0 746,0 746,161 712,161 712,57 669,144 649,144 606,57 606,161" />}
  </svg>
);
