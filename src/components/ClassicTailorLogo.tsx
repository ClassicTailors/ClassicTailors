interface ClassicTailorLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * Custom heritage CT monogram + ClassicTailor wordmark.
 * Features an architectural interlocked C & T crest framed with subtle
 * bespoke stitch detailing.
 */
export function ClassicTailorLogo({
  variant = 'dark',
  size = 'md',
}: ClassicTailorLogoProps) {
  const isLight = variant === 'light';
  const markSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const wordmarkSize = size === 'sm' ? 'text-xl' : 'text-xl sm:text-2xl';

  const frameStroke = isLight ? '#B69A63' : '#172B3A';
  const frameBg = isLight ? 'rgba(23, 43, 58, 0.72)' : '#172B3A';
  const letterCColor = '#F7F5EF';
  const letterTColor = '#B69A63';
  const stitchColor = isLight ? 'rgba(232, 221, 200, 0.45)' : 'rgba(182, 154, 99, 0.55)';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${markSize} shrink-0`}
      >
        {/* Outer architectural emblem frame */}
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="2"
          fill={frameBg}
          stroke={frameStroke}
          strokeWidth="1.25"
        />
        {/* Inner fine tailor-stitch border */}
        <rect
          x="4.75"
          y="4.75"
          width="34.5"
          height="34.5"
          rx="1"
          stroke={stitchColor}
          strokeWidth="0.75"
          strokeDasharray="2.2 2"
        />
        {/* Heritage Serif C arc */}
        <path
          d="M23.5 13.8C21.8 12.6 19.8 12 17.7 12C12.5 12 8.8 16.2 8.8 22C8.8 27.8 12.5 32 17.7 32C20.1 32 22.1 31.2 23.7 29.7"
          stroke={letterCColor}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Subtle C upper serif terminal */}
        <line
          x1="23.5"
          y1="11.6"
          x2="23.5"
          y2="14.9"
          stroke={letterCColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Interlocked Golden T crossbar + stem */}
        <path
          d="M19.8 15.2H34.4"
          stroke={letterTColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* T crossbar serifs */}
        <line
          x1="19.8"
          y1="15.2"
          x2="19.8"
          y2="17.3"
          stroke={letterTColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <line
          x1="34.4"
          y1="15.2"
          x2="34.4"
          y2="17.3"
          stroke={letterTColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* T vertical stem with subtle needle-eye diamond accent */}
        <path
          d="M27.1 15.5V31.6"
          stroke={letterTColor}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Base serif of T */}
        <path
          d="M24.2 31.6H30"
          stroke={letterTColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-serif ${wordmarkSize} font-semibold tracking-tight leading-none ${
          isLight ? 'text-[#F7F5EF]' : 'text-[#172B3A]'
        }`}
      >
        Classic<span className={isLight ? 'text-[#B69A63]' : 'text-[#A68B5B]'}>Tailor</span>
      </span>
    </span>
  );
}
