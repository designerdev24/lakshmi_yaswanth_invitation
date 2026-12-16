import React, { useId, useMemo } from 'react';
import { motion } from 'motion/react';

type PetalKind =
  | 'light-cream'
  | 'warm-cream'
  | 'light-pink'
  | 'soft-blush'
  | 'crimson-rose'
  | 'champagne-gold'
  | 'marigold';

interface PetalConfig {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  rotateStart: number;
  rotateXEnd: number;
  rotateYEnd: number;
  opacity: number;
  kind: PetalKind;
}

interface FlowerShowerProps {
  count?: number;
  palette?: 'cream-pink' | 'festive';
  className?: string;
  zIndexClass?: string;
}

const seeded = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export const FlowerShower: React.FC<FlowerShowerProps> = ({
  count = 24,
  palette = 'cream-pink',
  className = 'fixed inset-0',
  zIndexClass = 'z-30',
}) => {
  const uid = useId().replace(/:/g, '');

  const petals = useMemo<PetalConfig[]>(() => {
    const kinds: PetalKind[] =
      palette === 'cream-pink'
        ? ['light-cream', 'light-pink', 'warm-cream', 'soft-blush']
        : ['crimson-rose', 'champagne-gold', 'soft-blush', 'light-cream', 'marigold'];

    return Array.from({ length: count }).map((_, i) => {
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 101);
      const r3 = seeded(i + 201);
      const r4 = seeded(i + 301);
      const r5 = seeded(i + 401);

      return {
        id: i,
        left: 2 + ((i + r1 * 0.85) / count) * 96,
        size: 13 + r2 * 12,
        duration: 9 + r3 * 7,
        // Keep initial batch appearing right away while staggering the rest
        delay: i < 6 ? i * 0.35 : r4 * 7.5,
        sway: 22 + r5 * 34,
        rotateStart: r1 * 360,
        rotateXEnd: (r2 - 0.5) * 620,
        rotateYEnd: (r3 - 0.5) * 620,
        opacity: 0.62 + r4 * 0.32,
        kind: kinds[i % kinds.length],
      };
    });
  }, [count, palette]);

  const gradMap: Record<PetalKind, string> = {
    'light-cream': `url(#${uid}-lightCream)`,
    'warm-cream': `url(#${uid}-warmCream)`,
    'light-pink': `url(#${uid}-lightPink)`,
    'soft-blush': `url(#${uid}-softBlush)`,
    'crimson-rose': `url(#${uid}-rose)`,
    'champagne-gold': `url(#${uid}-gold)`,
    marigold: `url(#${uid}-marigold)`,
  };

  return (
    <div
      aria-hidden="true"
      className={`${className} ${zIndexClass} overflow-hidden pointer-events-none select-none`}
    >
      <svg className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <linearGradient id={`${uid}-lightCream`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FFF7E6" />
            <stop offset="100%" stopColor="#EED9B3" />
          </linearGradient>
          <linearGradient id={`${uid}-warmCream`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="60%" stopColor="#F8E7C6" />
            <stop offset="100%" stopColor="#E2C38E" />
          </linearGradient>
          <linearGradient id={`${uid}-lightPink`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0F4" />
            <stop offset="55%" stopColor="#FFC7D8" />
            <stop offset="100%" stopColor="#F29BB5" />
          </linearGradient>
          <linearGradient id={`${uid}-softBlush`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE6EE" />
            <stop offset="60%" stopColor="#FFB8CE" />
            <stop offset="100%" stopColor="#E888A6" />
          </linearGradient>
          <linearGradient id={`${uid}-rose`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D62849" />
            <stop offset="65%" stopColor="#8F112A" />
            <stop offset="100%" stopColor="#4F0615" />
          </linearGradient>
          <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8F691A" />
          </linearGradient>
          <linearGradient id={`${uid}-marigold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD15C" />
            <stop offset="60%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
      </svg>

      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            top: '-8%',
            left: `${p.left}%`,
            opacity: 0,
            scale: 0.65,
            rotate: p.rotateStart,
            rotateX: 0,
            rotateY: 0,
          }}
          animate={{
            top: '108%',
            x: [0, p.sway, -p.sway * 0.85, p.sway * 0.4, 0],
            rotate: p.rotateStart + 260,
            rotateX: p.rotateXEnd,
            rotateY: p.rotateYEnd,
            opacity: [0, p.opacity, p.opacity, 0],
            scale: [0.72, 1, 0.94, 0.74],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size * 1.38,
            perspective: 500,
            willChange: 'transform, top, opacity',
          }}
        >
          <svg
            viewBox="0 0 32 42"
            className="w-full h-full drop-shadow-[0_4px_8px_rgba(88,42,26,0.18)]"
          >
            <path
              d="M16 1 C 27 8, 31 23, 16 41 C 1 23, 5 8, 16 1 Z"
              fill={gradMap[p.kind]}
              opacity={0.94}
            />
            <path
              d="M16 5 C 17 17, 16 28, 16 37"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.7"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
