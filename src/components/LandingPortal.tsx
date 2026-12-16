import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { FlowerShower } from './FlowerShower';
import { BrassLamp, HangingGarlands } from './FestiveDecor';
import bananaTreeLeftSvg from '../../assets/banana_tree_left.svg';
import bananaTreeRightSvg from '../../assets/banana_tree.svg';

interface LandingPortalProps {
  onOpen: () => void;
}

const BURST_PARTICLES = Array.from({ length: 24 }).map((_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const dist = 95 + (i % 3) * 48;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: i % 2 === 0 ? 8 : 5,
  };
});

export const LandingPortal: React.FC<LandingPortalProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleTriggerOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 920);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#0E4A25] flex items-center justify-center select-none"
      style={{ perspective: 1600 }}
    >
      {/* Sunlit Emerald & Golden Sunburst Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#F4D03F_0%,#5BB347_38%,#0F5E2C_74%,#08381A_100%)]"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-40 sunburst-rays opacity-55"
      />

      {/* Hanging Marigold & Jasmine Garlands */}
      <HangingGarlands />

      {/* Falling Flower Petals */}
      <FlowerShower count={22} className="absolute inset-0" zIndexClass="z-20" />

      {/* Left 3D Door with Swaying Banana Leaf */}
      <motion.div
        initial={{ rotateY: 0, x: 0 }}
        animate={
          isOpening
            ? { rotateY: -86, x: '-26%', opacity: 0.1 }
            : { rotateY: 0, x: 0, opacity: 1 }
        }
        transition={{ duration: 1.0, ease: [0.65, 0, 0.25, 1] }}
        style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
        className="absolute inset-y-0 left-0 w-1/2 z-10 bg-gradient-to-br from-[#0F5D2B]/90 via-[#0A4721]/85 to-[#062F15]/95 border-r border-[#FFE082]/45 shadow-[inset_-24px_0_60px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <div className="absolute inset-3 sm:inset-6 border border-[#FFE082]/30 rounded-l-2xl pointer-events-none" />
        <motion.img
          src={bananaTreeLeftSvg}
          alt=""
          animate={{ rotate: [0, 1.5, 0], y: [0, -5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-10 bottom-10 h-[55vh] max-h-[460px] w-auto object-contain opacity-90 origin-bottom pointer-events-none drop-shadow-2xl"
        />
      </motion.div>

      {/* Right 3D Door with Swaying Banana Leaf */}
      <motion.div
        initial={{ rotateY: 0, x: 0 }}
        animate={
          isOpening
            ? { rotateY: 86, x: '26%', opacity: 0.1 }
            : { rotateY: 0, x: 0, opacity: 1 }
        }
        transition={{ duration: 1.0, ease: [0.65, 0, 0.25, 1] }}
        style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
        className="absolute inset-y-0 right-0 w-1/2 z-10 bg-gradient-to-bl from-[#0F5D2B]/90 via-[#0A4721]/85 to-[#062F15]/95 border-l border-[#FFE082]/45 shadow-[inset_24px_0_60px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <div className="absolute inset-3 sm:inset-6 border border-[#FFE082]/30 rounded-r-2xl pointer-events-none" />
        <motion.img
          src={bananaTreeRightSvg}
          alt=""
          animate={{ rotate: [0, -1.5, 0], y: [0, -5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute -right-10 bottom-10 h-[55vh] max-h-[460px] w-auto object-contain opacity-90 origin-bottom pointer-events-none drop-shadow-2xl"
        />
      </motion.div>

      {/* Bottom Corner Glowing Brass Lamps */}
      <div className="pointer-events-none absolute bottom-2 left-4 sm:left-10 z-20 scale-75 sm:scale-90 opacity-90">
        <BrassLamp />
      </div>
      <div className="pointer-events-none absolute bottom-2 right-4 sm:right-10 z-20 scale-75 sm:scale-90 opacity-90">
        <BrassLamp />
      </div>

      {/* Center Festive Lockup & Heart Seal */}
      <motion.div
        animate={
          isOpening
            ? { scale: 1.15, opacity: 0, filter: 'blur(6px)' }
            : { scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="relative z-30 flex flex-col items-center text-center px-6 max-w-lg"
      >
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-[#FFE082]/50 text-[#FFF8DC] font-display text-[10px] sm:text-xs tracking-[0.28em] uppercase shadow"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FFD15C]" />
          The Grandhi Family Cordially Invites You
        </motion.span>

        {/* Video-Inspired L ❤️ Y Lockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, type: 'spring', stiffness: 160 }}
          className="mt-5 flex items-center justify-center gap-3 sm:gap-4"
        >
          <span className="font-pop text-6xl sm:text-7xl font-bold text-3d-gold">
            L
          </span>
          <motion.span
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#FF4D6D] to-[#B30024] shadow-[0_10px_25px_rgba(179,0,36,0.5)] border-2 border-[#FFE082]"
          >
            <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-current" />
          </motion.span>
          <span className="font-pop text-6xl sm:text-7xl font-bold text-3d-gold">
            Y
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-1 font-pop text-3xl sm:text-5xl font-bold text-3d-gold tracking-wide"
        >
          Kalyanam
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-2 font-serif italic text-xl sm:text-2xl text-[#FFF8DF] drop-shadow"
        >
          Lakshmi Shiva Deepthi &amp; Yaswanth Sai Kishore
        </motion.p>

        {/* Interactive Gold & Crimson Seal Button */}
        <motion.button
          type="button"
          onClick={handleTriggerOpen}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Open wedding invitation"
          className="relative mt-8 mb-6 group cursor-pointer focus:outline-none"
        >
          <span className="absolute -inset-4 rounded-full border-2 border-[#FFE082]/60 animate-pulse-ring pointer-events-none" />
          <span
            className="absolute -inset-7 rounded-full border border-[#FFE082]/35 animate-pulse-ring pointer-events-none"
            style={{ animationDelay: '0.8s' }}
          />
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFDF73_0%,#D99B1E_58%,#8F5B08_100%)] border-4 border-[#FFF8D6] shadow-[0_18px_45px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center text-[#2B1803]">
            <Sparkles className="w-6 h-6 mb-1 text-[#7A0B1E]" />
            <span className="font-pop text-sm sm:text-base font-bold tracking-wide uppercase">
              Tap to Open
            </span>
            <span className="text-[10px] font-semibold tracking-widest uppercase opacity-80">
              Dec 2026
            </span>
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleTriggerOpen}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#0A4721] font-pop text-sm font-bold tracking-wide shadow-[0_14px_32px_rgba(0,0,0,0.28)] hover:bg-[#FFF8DC] transition-colors cursor-pointer"
        >
          Unveil the Celebration
        </motion.button>
      </motion.div>

      {/* Celebratory Gold Sparkle Burst */}
      <AnimatePresence>
        {isOpening && (
          <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
            {BURST_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                animate={{ x: p.x, y: p.y, scale: [1, 1.4, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                style={{ width: p.size, height: p.size }}
                className="absolute rounded-full bg-[#FFF099] shadow-[0_0_12px_#FFD15C]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
