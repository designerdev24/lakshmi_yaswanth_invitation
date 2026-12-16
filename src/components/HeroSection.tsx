import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { COUPLE_DATA } from '../data/weddingData';
import { Tilt3DCard } from './Tilt3DCard';
import { BrassLamp, HangingGarlands, WeddingRingsGlow } from './FestiveDecor';
import bananaTreeLeftSvg from '../../assets/banana_tree_left.svg';
import bananaTreeRightSvg from '../../assets/banana_tree.svg';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeRemaining = (targetISO: string): TimeLeft => {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeRemaining(COUPLE_DATA.muhurthamISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(COUPLE_DATA.muhurthamISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // 3D Scroll Parallax Layers
  const leavesY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const raysScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentRotateX = useTransform(scrollYProgress, [0, 1], [0, 10]);

  const scrollToScratch = () => {
    const el = document.getElementById('scratch-date');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const countdownUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <section
      ref={sectionRef}
      style={{ perspective: 1200 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-20 sm:py-24 select-none bg-[linear-gradient(165deg,#0C9DB0_0%,#2EB872_48%,#7ED957_100%)]"
    >
      {/* Sunburst Light Rays */}
      <motion.div
        style={{ scale: raysScale }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-32 sunburst-rays opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,248,184,0.45)_0%,transparent_62%)]"
      />

      {/* Hanging Marigold & Jasmine Garlands */}
      <HangingGarlands />

      {/* Parallax Flanking Banana Leaves */}
      <motion.div
        style={{ y: leavesY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between items-end z-10 overflow-hidden"
      >
        <img
          src={bananaTreeLeftSvg}
          alt=""
          className="-ml-16 sm:-ml-10 h-[36vh] sm:h-[46vh] max-h-[420px] w-auto object-contain opacity-85 drop-shadow-2xl"
        />
        <img
          src={bananaTreeRightSvg}
          alt=""
          className="-mr-16 sm:-mr-10 h-[36vh] sm:h-[46vh] max-h-[420px] w-auto object-contain opacity-85 drop-shadow-2xl"
        />
      </motion.div>

      {/* Bottom Corner Glowing Brass Lamps */}
      <div className="pointer-events-none hidden sm:block absolute bottom-3 left-10 z-20 scale-90">
        <BrassLamp />
      </div>
      <div className="pointer-events-none hidden sm:block absolute bottom-3 right-10 z-20 scale-90">
        <BrassLamp />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, rotateX: contentRotateX }}
        className="relative z-20 w-full max-w-3xl mx-auto flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/45 text-white font-display text-[10px] sm:text-xs tracking-[0.26em] uppercase shadow-md mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FFE57F]" />
          With Divine Blessings • A Celebration of Togetherness
        </motion.div>

        {/* Glowing Rings Prop from Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, type: 'spring' }}
          className="mb-2"
        >
          <WeddingRingsGlow />
        </motion.div>

        {/* Joyful 3D Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-1"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase text-[#FFF8DC] font-semibold drop-shadow">
            {COUPLE_DATA.familyName} Invites You To
          </p>
          <h1 className="font-pop text-5xl sm:text-7xl md:text-8xl font-bold text-3d-teal leading-tight">
            Lakshmi
          </h1>
          <div className="flex items-center justify-center gap-3 py-1">
            <span className="h-[2px] w-12 bg-white/60 rounded-full" />
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E11D48] border-2 border-[#FFE082] shadow-lg">
              <Heart className="w-5 h-5 text-white fill-current" />
            </span>
            <span className="h-[2px] w-12 bg-white/60 rounded-full" />
          </div>
          <h1 className="font-pop text-5xl sm:text-7xl md:text-8xl font-bold text-3d-teal leading-tight">
            Yaswanth
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-4 font-serif italic text-xl sm:text-2xl text-[#FFFDF2] max-w-lg drop-shadow"
        >
          “A Celebration of Togetherness — join us in Kakinada as two hearts unite in love, laughter, and tradition.”
        </motion.p>

        {/* 3D Frosted Countdown Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="mt-8 w-full max-w-md group"
        >
          <Tilt3DCard maxTilt={8}>
            <div className="festive-glass rounded-3xl p-5 sm:p-6">
              <div className="text-[11px] font-display tracking-[0.26em] uppercase text-[#FFF3B8] font-semibold mb-3">
                Countdown to the Big Day • Kakinada
              </div>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl bg-[#04474D]/55 border border-[#FFE082]/40 py-3 px-1 flex flex-col items-center justify-center shadow-inner"
                  >
                    <span className="font-pop text-2xl sm:text-3xl font-bold text-[#FFE57F] tabular-nums drop-shadow">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="mt-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-white/90">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>

        {/* Scroll CTA to Scratch Card */}
        <motion.button
          type="button"
          onClick={scrollToScratch}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-9 inline-flex flex-col items-center gap-2 text-xs font-pop font-semibold tracking-wider uppercase text-white hover:text-[#FFF3B8] transition-colors cursor-pointer drop-shadow"
        >
          <span>Scratch Card Below to Reveal the Date</span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-9 h-9 rounded-full bg-white/20 border border-white/50 flex items-center justify-center backdrop-blur-sm"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
};
