import React, { useMemo } from 'react';
import { motion } from 'motion/react';

type PetalKind = 'crimson-rose' | 'champagne-gold' | 'blush-peony' | 'ivory-jasmine' | 'marigold';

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
  className?: string;
  zIndexClass?: string;
}

const seeded = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export const FlowerShower: React.FC<FlowerShowerProps> = ({
  count = 24,
  className = 'fixed inset-0',
  zIndexClass = 'z-30',
}) => {
  const petals = useMemo<PetalConfig[]>(() => {
    const kinds: PetalKind[] = [
      'crimson-rose',
      'champagne-gold',
      'blush-peony',
      'ivory-jasmine',
      'marigold',
      'crimson-rose',
    ];

    return Array.from({ length: count }).map((_, i) => {
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 101);
      const r3 = seeded(i + 201);
      const r4 = seeded(i + 301);
      const r5 = seeded(i + 401);

      return {
        id: i,
        left: 2 + ((i + r1 * 0.85) / count) * 96,
        size: 13 + r2 * 13,
        duration: 10 + r3 * 8,
        delay: r4 * 10,
        sway: 24 + r5 * 36,
        rotateStart: r1 * 360,
        rotateXEnd: (r2 - 0.5) * 620,
        rotateYEnd: (r3 - 0.5) * 620,
        opacity: 0.52 + r4 * 0.36,
        kind: kinds[i % kinds.length],
      };
    });
  }, [count]);

  const gradMap: Record<PetalKind, string> = {
    'crimson-rose': 'url(#luxRoseGrad)',
    'champagne-gold': 'url(#luxGoldGrad)',
    'blush-peony': 'url(#luxBlushGrad)',
    'ivory-jasmine': 'url(#luxJasmineGrad)',
    marigold: 'url(#luxMarigoldGrad)',
  };

  return (
    <div
      aria-hidden="true"
      className={`${className} ${zIndexClass} overflow-hidden pointer-events-none select-none`}
    >
      <svg className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <linearGradient id="luxRoseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D62849" />
            <stop offset="65%" stopColor="#8F112A" />
            <stop offset="100%" stopColor="#4F0615" />
          </linearGradient>
          <linearGradient id="luxGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8F691A" />
          </linearGradient>
          <linearGradient id="luxBlushGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAD2DC" />
            <stop offset="65%" stopColor="#E68A9E" />
            <stop offset="100%" stopColor="#B8526A" />
          </linearGradient>
          <linearGradient id="luxJasmineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#FAF0DA" />
            <stop offset="100%" stopColor="#E5C878" />
          </linearGradient>
          <linearGradient id="luxMarigoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
            scale: [0.7, 1, 0.92, 0.72],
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
            className="w-full h-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.22)]"
          >
            <path
              d="M16 1 C 27 8, 31 23, 16 41 C 1 23, 5 8, 16 1 Z"
              fill={gradMap[p.kind]}
              opacity={0.92}
            />
            <path
              d="M16 5 C 17 17, 16 28, 16 37"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="0.7"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
