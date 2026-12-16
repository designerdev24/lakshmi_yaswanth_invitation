import React from 'react';

interface OrnamentDividerProps {
  tone?: 'gold' | 'dark';
  className?: string;
}

export const OrnamentDivider: React.FC<OrnamentDividerProps> = ({
  tone = 'gold',
  className = '',
}) => {
  const strokeColor = tone === 'gold' ? '#D4AF37' : '#8A6721';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 w-full max-w-xs mx-auto ${className}`}
    >
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to right, transparent, ${strokeColor})`,
        }}
      />
      <svg
        width="36"
        height="18"
        viewBox="0 0 36 18"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M18 1L22 9L18 17L14 9L18 1Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill={strokeColor}
          fillOpacity="0.22"
        />
        <circle cx="7" cy="9" r="2" fill={strokeColor} fillOpacity="0.7" />
        <circle cx="29" cy="9" r="2" fill={strokeColor} fillOpacity="0.7" />
      </svg>
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to left, transparent, ${strokeColor})`,
        }}
      />
    </div>
  );
};
