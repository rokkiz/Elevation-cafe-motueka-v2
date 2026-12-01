import React from 'react';

interface ElevationLogoProps {
  compact?: boolean;
  className?: string;
}

export const ElevationLogo: React.FC<ElevationLogoProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      {/* Elevation burgundy overlapping geometric mountain-peak SVG emblem */}
      <svg
        width={compact ? 34 : 40}
        height={compact ? 26 : 30}
        viewBox="0 0 48 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 w-8 h-6 sm:w-10 sm:h-[30px]"
      >
        {/* Secondary overlapping right peak */}
        <path
          d="M21 30L33.5 9.5L46 30H21Z"
          fill="rgba(158, 31, 30, 0.22)"
          stroke="#9E1F1E"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Primary left-center burgundy mountain peak */}
        <path
          d="M3 30L18.5 5L34 30H3Z"
          fill="#9E1F1E"
          fillOpacity="0.92"
          className="stroke-ink"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Crisp snow-ridge summit chevron */}
        <path
          d="M14.2 12L18.5 5L22.8 12L20.4 10.6L18.5 12.6L16.6 10.6L14.2 12Z"
          fill="#F7F5F0"
        />
        {/* Subtle brass horizon line */}
        <line
          x1="2"
          y1="33.5"
          x2="46"
          y2="33.5"
          stroke="rgba(200, 155, 84, 0.45)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-[0.2em] sm:tracking-[0.26em] text-ink text-xs sm:text-base">
          ELEVATION
        </span>
        {!compact && (
          <span className="mt-1 text-[7px] sm:text-[9px] tracking-[0.14em] sm:tracking-[0.24em] text-muted font-medium uppercase whitespace-nowrap">
            CAFE • RESTAURANT • BAR
          </span>
        )}
      </div>
    </div>
  );
};


