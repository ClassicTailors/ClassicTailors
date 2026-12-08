import { useId } from 'react';

interface ClassicTailorLogoProps {
  variant?: 'light' | 'dark';
  layout?: 'horizontal' | 'stacked';
}

/**
 * ClassicTailor Heritage Monogram & Wordmark
 * Inspired by classic serif bespoke tailoring emblems:
 * sculpted overlapping "C" & "T", angled sewing needle with eye,
 * flowing woven thread, spaced serif wordmark, and 4-hole tailor button divider.
 */
export function ClassicTailorLogo({
  variant = 'dark',
  layout = 'horizontal',
}: ClassicTailorLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ct-gold-${uid}`;
  const isLight = variant === 'light';

  // Metallic gold gradient on dark surfaces; deeper burnished antique bronze-gold on ivory
  const stops = isLight
    ? [
        { offset: '0%', color: '#E8CB8B' },
        { offset: '38%', color: '#C9A45A' },
        { offset: '72%', color: '#DFBE7A' },
        { offset: '100%', color: '#A9833D' },
      ]
    : [
        { offset: '0%', color: '#A68341' },
        { offset: '45%', color: '#84652D' },
        { offset: '80%', color: '#9E7D3F' },
        { offset: '100%', color: '#6E5221' },
      ];

  const knockoutColor = isLight ? '#172B3A' : '#F7F5EF';
  const wordmarkColor = isLight ? 'text-[#DFBE7A]' : 'text-[#172B3A]';
  const buttonFill = `url(#${gradId})`;

  const monogramSvg = (
    <svg
      viewBox="0 0 148 94"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={
        layout === 'stacked'
          ? 'w-36 sm:w-40 h-auto shrink-0'
          : 'w-10 sm:w-[56px] h-auto shrink-0'
      }
    >
      <defs>
        <linearGradient id={gradId} x1="8%" y1="6%" x2="92%" y2="94%">
          {stops.map((stop) => (
            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
          ))}
        </linearGradient>
      </defs>

      {/* Sculpted high-contrast serif "C" */}
      <text
        x="24"
        y="74"
        fill={`url(#${gradId})`}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="600"
        fontSize="86"
      >
        C
      </text>

      {/* Sculpted serif "T" positioned elegantly into the open mouth of the C */}
      <text
        x="67"
        y="86"
        fill={`url(#${gradId})`}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="600"
        fontSize="74"
      >
        T
      </text>

      {/* Angled sewing needle on the right side of the T */}
      <g transform="translate(118 46) rotate(29)">
        {/* Tapered needle body with rounded eye head and fine lower tip */}
        <path
          d="M 0 -30 C 2.4 -30 3.2 -26 2.6 -18 L 0.55 29 C 0.3 31 -0.3 31 -0.55 29 L -2.6 -18 C -3.2 -26 -2.4 -30 0 -30 Z"
          fill={`url(#${gradId})`}
        />
        {/* Elongated needle eye cutout */}
        <ellipse cx="0" cy="-21.5" rx="1.15" ry="4.8" fill={knockoutColor} />
      </g>

      {/* Thread loop emerging behind/through the needle eye on the right */}
      <path
        d="M 129 22 C 122 19 118 23 124 26 C 139 30 144 45 129 56"
        stroke={`url(#${gradId})`}
        strokeWidth="1.65"
        strokeLinecap="round"
        fill="none"
      />

      {/* Subtle knockout halo where the flowing thread crosses over the T stem */}
      <path
        d="M 56 54 C 74 47 93 60 112 52 C 120 48 126 37 130 27"
        stroke={knockoutColor}
        strokeWidth="5.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Main graceful flowing golden thread weaving from the needle eye across T and C to a left tail */}
      <path
        d="M 130 27 C 124 41 116 53 102 56 C 85 59 69 49 52 54 C 41 57 38 64 46 69"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />

      {/* Sweeping lower-left thread flourish tapering cleanly off the base of the C */}
      <path
        d="M 45 69 C 31 66 18 71 7 87"
        stroke={`url(#${gradId})`}
        strokeWidth="1.85"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );

  if (layout === 'stacked') {
    return (
      <span className="inline-flex flex-col items-center select-none">
        {monogramSvg}

        <span
          className={`mt-1 font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] leading-none uppercase ${wordmarkColor}`}
        >
          CLASSIC TAILOR
        </span>

        {/* Tapered hairlines flanking the signature 4-hole tailor's button */}
        <svg
          viewBox="0 0 220 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-48 sm:w-52 h-7 mt-1.5"
        >
          <defs>
            <linearGradient id={`${gradId}-rule`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={stops[0].color} stopOpacity="0" />
              <stop offset="35%" stopColor={stops[0].color} stopOpacity="0.95" />
              <stop offset="100%" stopColor={stops[1].color} stopOpacity="1" />
            </linearGradient>
            <linearGradient id={`${gradId}-rule-r`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={stops[1].color} stopOpacity="1" />
              <stop offset="65%" stopColor={stops[0].color} stopOpacity="0.95" />
              <stop offset="100%" stopColor={stops[0].color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Left tapered line */}
          <polygon points="8,14 91,12.9 91,15.1" fill={`url(#${gradId}-rule)`} />
          {/* Right tapered line */}
          <polygon points="212,14 129,12.9 129,15.1" fill={`url(#${gradId}-rule-r)`} />

          {/* 4-hole classic tailor's button */}
          <circle cx="110" cy="14" r="11" fill={buttonFill} />
          <circle
            cx="110"
            cy="14"
            r="8.4"
            fill="none"
            stroke={knockoutColor}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <circle cx="107.2" cy="11.2" r="1.45" fill={knockoutColor} />
          <circle cx="112.8" cy="11.2" r="1.45" fill={knockoutColor} />
          <circle cx="107.2" cy="16.8" r="1.45" fill={knockoutColor} />
          <circle cx="112.8" cy="16.8" r="1.45" fill={knockoutColor} />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap shrink-0 select-none">
      {monogramSvg}
      <span
        className={`font-serif text-[15px] sm:text-[1.35rem] font-semibold tracking-[0.08em] sm:tracking-[0.13em] leading-none uppercase ${wordmarkColor}`}
      >
        CLASSIC TAILOR
      </span>
    </span>
  );
}
