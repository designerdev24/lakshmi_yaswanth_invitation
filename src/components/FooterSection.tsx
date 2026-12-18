import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { COUPLE_DATA } from '../data/weddingData';
import { SacredKalash } from './FestiveDecor';
import { HangingDhandaSet } from './HangingDhandaSet';
import { BouncyLetters } from './BouncyLetters';
import deepamLeavesImg from '../../assets/Deepam with Banana leaves.png';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background:
          'linear-gradient(175deg, #FF6F00 0%, #EE3800 50%, #B81400 100%)',
      }}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-28 pb-24 sm:py-32 px-4 sm:px-6 overflow-hidden text-white text-center"
    >
      {/* Sunburst Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-40 sunburst-rays opacity-35"
      />

      {/* Top Hanging Dhandas */}
      <HangingDhandaSet />

      {/* Bottom-Left Sacred Kalash */}
      <motion.div
        initial={{ x: -48, y: 24, opacity: 0 }}
        whileInView={{ x: 0, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: 'spring', stiffness: 130, damping: 16, delay: 0.25 }}
        className="pointer-events-none absolute bottom-3 left-2 sm:bottom-6 sm:left-10 z-10 flex flex-col items-center"
      >
        <div
          aria-hidden="true"
          className="w-24 h-24 -mb-20 rounded-full bg-[#FFD15C]/30 blur-2xl"
        />
        <SacredKalash className="scale-90 sm:scale-115" />
      </motion.div>

      {/* Bottom-Right Brass Deepam with Banana Leaves */}
      <motion.div
        initial={{ x: 48, y: 28, opacity: 0 }}
        whileInView={{ x: 0, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: 'spring', stiffness: 130, damping: 16, delay: 0.25 }}
        className="pointer-events-none absolute bottom-0 right-0 z-10 flex items-end"
      >
        <img
          src={deepamLeavesImg}
          alt=""
          className="h-[32dvh] max-h-[260px] sm:h-[46dvh] sm:max-h-[420px] w-auto object-contain object-bottom -scale-x-100 drop-shadow-[0_12px_24px_rgba(79,16,0,0.48)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 max-w-xl w-full mx-auto flex flex-col items-center px-6 sm:px-0"
      >
        {/* Couple Names */}
        <p className="font-pop text-2xl sm:text-3xl font-bold text-white tracking-wide [text-shadow:2px_2px_0_#15803D,0_5px_14px_rgba(92,16,0,0.4)]">
          <BouncyLetters
            text="Deepthi & Yeshwanth"
            stepDelay={0.035}
            viewportTrigger
          />
        </p>

        {/* Stacked Save / the Date Script Lockup with Green 3D Extrusion */}
        <h2 className="mt-3 flex flex-col items-center font-script text-white [text-shadow:3px_3px_0_#15803D,0_8px_22px_rgba(92,16,0,0.42)]">
          <span className="text-[74px] sm:text-8xl md:text-9xl leading-[0.86]">
            <BouncyLetters
              text="Save"
              baseDelay={0.18}
              stepDelay={0.05}
              viewportTrigger
            />
          </span>
          <span className="text-[60px] sm:text-7xl md:text-8xl leading-[0.94]">
            <BouncyLetters
              text="the Date"
              baseDelay={0.34}
              stepDelay={0.04}
              viewportTrigger
            />
          </span>
        </h2>

        {/* Date Lockup matching reference image */}
        <p className="mt-4 font-pop text-3xl sm:text-4xl md:text-[42px] font-bold text-white tracking-wide [text-shadow:2px_2px_0_#15803D,0_6px_16px_rgba(92,16,0,0.4)]">
          Dec 23 | 2026
        </p>

        <div className="mt-8 rounded-3xl bg-[#4A0E00]/38 backdrop-blur-md border border-[#FFE8A3]/45 p-5 sm:p-7 max-w-md sm:max-w-lg w-full space-y-2.5 text-center shadow-[0_20px_50px_rgba(68,12,0,0.35)]">
          <div className="text-[11px] font-display tracking-[0.24em] uppercase text-[#FFF5B8]">
            Cordially Invited By
          </div>
          <h3 className="font-pop text-xl sm:text-2xl font-bold text-white">
            {COUPLE_DATA.blessings.hosts}
          </h3>
          <p className="text-xs sm:text-sm text-[#FFF8E6] leading-relaxed">
            {COUPLE_DATA.blessings.elders}
          </p>
          <div className="pt-2.5 border-t border-white/25">
            <p className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FFF3B8]">
              <Sparkles className="w-4 h-4 shrink-0" />
              {COUPLE_DATA.blessings.note}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#B42F00] font-pop text-xs font-bold tracking-wider uppercase shadow-xl hover:bg-[#FFF8DC] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
          Back to Top
        </button>

        <p className="mt-6 inline-flex items-center gap-1.5 text-[11px] text-[#FFE8D1] tracking-wider uppercase">
          Made with <Heart className="w-3.5 h-3.5 text-white fill-current" /> for Deepthi &amp; Yeshwanth
        </p>
      </motion.div>
    </footer>
  );
};
