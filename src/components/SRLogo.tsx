import React from 'react';

interface SRLogoProps {
  className?: string;
  showWordmark?: boolean;
  variant?: 'light' | 'dark';
}

/**
 * Custom corporate emblem for Sri Ramalingeshwara Plumbing & Electric Services Inc.
 * Combines SR initials, plumbing water tap & water drop (blue),
 * electrical plug & lightning bolt (orange) in a clean shield badge.
 */
export const SRLogo: React.FC<SRLogoProps> = ({
  className = '',
  showWordmark = true,
  variant = 'dark',
}) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#071D62]';
  const subtitleColor = variant === 'light' ? 'text-blue-200' : 'text-[#1247A5]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="48"
        height="48"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="SR Plumbing and Electric Emblem"
        className="shrink-0 drop-shadow-sm"
      >
        {/* Outer rounded corporate badge */}
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#071D62" />
        <rect
          x="4.5"
          y="4.5"
          width="55"
          height="55"
          rx="11.5"
          stroke="#1247A5"
          strokeWidth="1.5"
        />

        {/* Plumbing Water Tap (top-left blue accent) */}
        <path
          d="M11 16H21M16 12V16M13 12H19M12 16V20C12 21.1 12.9 22 14 22H18C19.1 22 20 21.1 20 20V16"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Water Drop under tap */}
        <path
          d="M16 25C16 25 12.5 29 12.5 31.3C12.5 33.2 14.1 34.8 16 34.8C17.9 34.8 19.5 33.2 19.5 31.3C19.5 29 16 25 16 25Z"
          fill="#38BDF8"
        />

        {/* Electrical Plug (top-right orange/white accent) */}
        <path
          d="M45 11V14M51 11V14M43 14H53V18C53 20.8 50.8 23 48 23C45.2 23 43 20.8 43 18V14Z"
          stroke="#F36B21"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 23V27"
          stroke="#F36B21"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Bold Corporate "SR" Initials */}
        <text
          x="21"
          y="48"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="-0.5"
        >
          S
        </text>
        <text
          x="33"
          y="48"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="-0.5"
        >
          R
        </text>

        {/* Orange Lightning Bolt intersecting right side */}
        <path
          d="M51 28L44 39H49.5L46.5 51L55 37.5H49.5L51 28Z"
          fill="#F36B21"
          stroke="#071D62"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-display text-sm sm:text-base font-extrabold tracking-tight ${titleColor}`}
          >
            Sri Ramalingeshwara
          </span>
          <span
            className={`text-[11px] sm:text-xs font-semibold tracking-wide uppercase ${subtitleColor}`}
          >
            Plumbing &amp; Electric Services Inc
          </span>
        </div>
      )}
    </div>
  );
};
