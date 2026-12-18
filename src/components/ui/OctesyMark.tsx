import React from 'react';

interface OctesyMarkProps {
  className?: string;
  accentColor?: string;
}

export const OctesyMark: React.FC<OctesyMarkProps> = ({
  className = 'w-8 h-8',
  accentColor = '#8CC63F',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer octagonal precision bezel */}
      <polygon
        points="22,4 42,4 60,22 60,42 42,60 22,60 4,42 4,22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner rotated kinetic core */}
      <polygon
        points="32,12 52,32 32,52 12,32"
        stroke={accentColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Central aperture ring */}
      <circle cx="32" cy="32" r="7" fill={accentColor} />
      <circle cx="32" cy="32" r="3" fill="#050505" />
    </svg>
  );
};
