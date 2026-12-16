import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { COUPLE_DATA } from '../data/weddingData';
import { BrassLamp, HangingGarlands, SacredKalash } from './FestiveDecor';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden text-white text-center bg-[linear-gradient(165deg,#FF9100_0%,#FF5900_55%,#C92A00_100%)]">
      {/* Sunburst Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-40 sunburst-rays opacity-50"
      />
      <HangingGarlands />

      {/* Bottom Corner Kalash & Brass Deepam from Finale of Inspiration Video */}
      <div className="pointer-events-none hidden sm:block absolute bottom-4 left-10 z-10 scale-105">
        <SacredKalash />
      </div>
      <div className="pointer-events-none hidden sm:block absolute bottom-4 right-10 z-10 scale-95">
        <BrassLamp />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 max-w-2xl mx-auto flex flex-col items-center"
      >
        <span className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase text-[#FFF8DC] font-semibold">
          Lakshmi &amp; Yaswanth
        </span>

        {/* Sweeping Save the Date Finale Script */}
        <h2 className="mt-2 font-script text-6xl sm:text-7xl md:text-8xl text-white drop-shadow-[0_6px_18px_rgba(102,24,0,0.45)] leading-none">
          Save the Date
        </h2>

        <p className="mt-2 font-pop text-2xl sm:text-3xl font-bold text-[#FFF5B8] tracking-wide drop-shadow">
          December 23 – 24, 2026 • Kakinada
        </p>

        <div className="mt-8 rounded-3xl festive-glass p-6 sm:p-8 max-w-xl w-full space-y-3 text-center">
          <div className="text-[11px] font-display tracking-[0.24em] uppercase text-[#FFF5B8]">
            Cordially Invited By
          </div>
          <h3 className="font-pop text-2xl sm:text-3xl font-bold text-white">
            {COUPLE_DATA.blessings.hosts}
          </h3>
          <p className="text-xs sm:text-sm text-[#FFF8E6] leading-relaxed">
            {COUPLE_DATA.blessings.elders}
          </p>
          <div className="pt-3 border-t border-white/25">
            <p className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FFF3B8]">
              <Sparkles className="w-4 h-4 shrink-0" />
              {COUPLE_DATA.blessings.note}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-9 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#B42F00] font-pop text-xs font-bold tracking-wider uppercase shadow-xl hover:bg-[#FFF8DC] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
          Back to Top
        </button>

        <p className="mt-8 inline-flex items-center gap-1.5 text-[11px] text-[#FFE8D1] tracking-wider uppercase">
          Made with <Heart className="w-3.5 h-3.5 text-white fill-current" /> for Lakshmi &amp; Yaswanth
        </p>
      </motion.div>
    </footer>
  );
};
