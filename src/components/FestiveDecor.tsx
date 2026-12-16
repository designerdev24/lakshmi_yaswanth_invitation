import React from 'react';
import { motion } from 'motion/react';

/* Hanging Marigold & Jasmine Garlands with Brass Temple Bells */
export const HangingGarlands: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const strands = [
    { left: '4%', len: 6, delay: 0 },
    { left: '11%', len: 4, delay: 0.3 },
    { left: '89%', len: 4, delay: 0.2 },
    { left: '96%', len: 6, delay: 0.5 },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 inset-x-0 z-20 overflow-hidden h-56 ${className}`}
    >
      {strands.map((strand, sIdx) => (
        <motion.div
          key={sIdx}
          animate={{ rotate: [-1.8, 1.8, -1.8] }}
          transition={{
            duration: 4.5 + sIdx * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: strand.delay,
          }}
          style={{ left: strand.left, transformOrigin: 'top center' }}
          className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
        >
          {/* Golden Thread */}
          <div className="w-[2px] h-3 bg-[#FFE28A]" />
          {/* Alternating Marigold & Jasmine Blossoms */}
          {Array.from({ length: strand.len }).map((_, bIdx) => {
            const isMarigold = bIdx % 2 === 0;
            return (
              <div
                key={bIdx}
                className={`-mt-0.5 rounded-full shadow-md border ${
                  isMarigold
                    ? 'w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-[#FFD633] via-[#FFA800] to-[#D95B00] border-[#FFE899]/60'
                    : 'w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-[#FFFFFF] via-[#FFF9E6] to-[#E5D399] border-white/80'
                }`}
              />
            );
          })}
          {/* Tiny Brass Bell */}
          <svg
            width="16"
            height="18"
            viewBox="0 0 16 18"
            className="-mt-0.5 drop-shadow"
          >
            <path
              d="M8 1 C5 1, 4 5, 3 11 L1 14 L15 14 L13 11 C12 5, 11 1, 8 1 Z"
              fill="#F5C443"
              stroke="#9E6908"
              strokeWidth="0.8"
            />
            <circle cx="8" cy="15.5" r="1.6" fill="#B8760B" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

/* Glowing Brass Nilavilakku / Deepam Oil Lamp with Flickering Flame */
export const BrassLamp: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div aria-hidden="true" className={`relative inline-flex flex-col items-center ${className}`}>
    {/* Soft Radial Candlelight Aura */}
    <motion.div
      animate={{ scale: [1, 1.16, 0.96, 1.1, 1], opacity: [0.55, 0.85, 0.6, 0.8, 0.55] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="w-16 h-16 -mb-9 rounded-full bg-[#FFE270]/65 blur-xl pointer-events-none"
    />
    <svg width="74" height="120" viewBox="0 0 74 120" fill="none" className="drop-shadow-xl">
      {/* Animated Flame */}
      <motion.path
        d="M37 6 C42 15, 44 23, 37 28 C30 23, 32 15, 37 6 Z"
        fill="url(#lampFlame)"
        animate={{ scaleY: [1, 1.12, 0.94, 1.06, 1], rotate: [-2, 2, -1, 1, -2] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '37px 27px' }}
      />
      {/* Oil Bowl */}
      <path
        d="M14 34 Q37 46 60 34 Q52 48 37 50 Q22 48 14 34 Z"
        fill="url(#brassGrad)"
      />
      <ellipse cx="37" cy="34" rx="22" ry="4.5" fill="#FDE08D" stroke="#9E6A0C" strokeWidth="1" />
      {/* Stem */}
      <path
        d="M33 49 L41 49 L40 72 L44 78 L39 84 L41 102 L33 102 L35 84 L30 78 L34 72 Z"
        fill="url(#brassGrad)"
      />
      {/* Base */}
      <path
        d="M17 114 Q37 104 57 114 L62 118 L12 118 Z"
        fill="url(#brassGrad)"
      />
      <defs>
        <linearGradient id="lampFlame" x1="37" y1="6" x2="37" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#FF7A00" />
        </linearGradient>
        <linearGradient id="brassGrad" x1="14" y1="34" x2="60" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="45%" stopColor="#E0A82E" />
          <stop offset="100%" stopColor="#8C5806" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

/* Sacred Kalash with Coconut, Mango Leaves & Marigold Garland */
export const SacredKalash: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    width="84"
    height="96"
    viewBox="0 0 84 96"
    fill="none"
    className={`drop-shadow-xl ${className}`}
  >
    {/* Mango Leaves */}
    <path d="M42 42 C24 28, 12 24, 10 12 C22 14, 34 24, 42 42 Z" fill="#1E7D34" />
    <path d="M42 42 C60 28, 72 24, 74 12 C62 14, 50 24, 42 42 Z" fill="#1E7D34" />
    <path d="M42 40 C30 22, 24 12, 26 2 C34 8, 40 20, 42 40 Z" fill="#2CA043" />
    <path d="M42 40 C54 22, 60 12, 58 2 C50 8, 44 20, 42 40 Z" fill="#2CA043" />
    {/* Coconut */}
    <ellipse cx="42" cy="30" rx="14" ry="17" fill="url(#coconutGrad)" />
    {/* Brass Kalash Pot */}
    <path
      d="M28 45 Q42 48 56 45 Q66 60 60 76 Q52 88 42 88 Q32 88 24 76 Q18 60 28 45 Z"
      fill="url(#kalashGold)"
    />
    <ellipse cx="42" cy="45" rx="16" ry="4" fill="#FFE699" />
    {/* Marigold Garland Accent */}
    <circle cx="29" cy="54" r="4.5" fill="#FF9800" />
    <circle cx="36" cy="59" r="4.5" fill="#FFC107" />
    <circle cx="42" cy="61" r="4.5" fill="#FF5722" />
    <circle cx="48" cy="59" r="4.5" fill="#FFC107" />
    <circle cx="55" cy="54" r="4.5" fill="#FF9800" />
    <defs>
      <linearGradient id="coconutGrad" x1="28" y1="13" x2="56" y2="47" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9C6028" />
        <stop offset="100%" stopColor="#4F2B0D" />
      </linearGradient>
      <linearGradient id="kalashGold" x1="20" y1="45" x2="64" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="45%" stopColor="#DF9F20" />
        <stop offset="100%" stopColor="#8A5205" />
      </linearGradient>
    </defs>
  </svg>
);

/* Banana Leaf Hospitality Illustration for Venue Section */
export const BananaLeafFeast: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 360 120"
    fill="none"
    className={`w-full max-w-sm mx-auto drop-shadow-2xl ${className}`}
  >
    {/* Banana Leaf Base */}
    <path
      d="M24 68 C70 22, 240 16, 338 44 C324 88, 250 106, 154 104 C82 102, 34 88, 24 68 Z"
      fill="url(#leafFeastGrad)"
      stroke="#A8E063"
      strokeWidth="1.5"
    />
    <path d="M30 66 Q185 52 332 45" stroke="#B7F07B" strokeWidth="1.8" opacity="0.65" />
    {/* Rice Mound */}
    <ellipse cx="195" cy="74" rx="34" ry="18" fill="#FFFDF7" />
    <ellipse cx="195" cy="70" rx="28" ry="13" fill="#FFFFFF" />
    {/* Traditional Sweets & Bowls */}
    <circle cx="115" cy="54" r="10" fill="#FFE082" stroke="#D97706" strokeWidth="1.2" />
    <circle cx="145" cy="48" r="9" fill="#FFAB40" stroke="#B45309" strokeWidth="1.2" />
    <circle cx="142" cy="76" r="11" fill="#F4511E" stroke="#FFF3E0" strokeWidth="1.2" />
    <circle cx="176" cy="44" r="8.5" fill="#FFF8E1" stroke="#FBC02D" strokeWidth="1.2" />
    <circle cx="242" cy="56" r="11" fill="#FFD54F" stroke="#F57F17" strokeWidth="1.2" />
    {/* Banana */}
    <path
      d="M262 72 Q288 80 306 58 Q298 46 276 56 Q266 64 262 72 Z"
      fill="#FFEB3B"
      stroke="#F57F17"
      strokeWidth="1"
    />
    <defs>
      <linearGradient id="leafFeastGrad" x1="24" y1="20" x2="338" y2="104" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B9B3E" />
        <stop offset="60%" stopColor="#1E7328" />
        <stop offset="100%" stopColor="#104E1A" />
      </linearGradient>
    </defs>
  </svg>
);

/* Glowing Twin Wedding Rings for "Celebration of Togetherness" */
export const WeddingRingsGlow: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <motion.div
    animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    className={`relative inline-flex items-center justify-center ${className}`}
  >
    <svg width="110" height="72" viewBox="0 0 110 72" fill="none" className="drop-shadow-xl">
      {/* Left Ring */}
      <circle
        cx="38"
        cy="42"
        r="21"
        stroke="url(#ringGold)"
        strokeWidth="6.5"
      />
      {/* Right Diamond Ring */}
      <circle
        cx="68"
        cy="42"
        r="21"
        stroke="url(#ringGold)"
        strokeWidth="6.5"
      />
      {/* Diamond */}
      <polygon
        points="68,8 78,16 68,25 58,16"
        fill="#E0F7FA"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      {/* Sparkle Star */}
      <path
        d="M78 6 L80 12 L86 14 L80 16 L78 22 L76 16 L70 14 L76 12 Z"
        fill="#FFF9C4"
      />
      <defs>
        <linearGradient id="ringGold" x1="14" y1="18" x2="90" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="45%" stopColor="#F5B014" />
          <stop offset="100%" stopColor="#A66504" />
        </linearGradient>
      </defs>
    </svg>
  </motion.div>
);
