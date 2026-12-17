import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Heart, MapPin } from 'lucide-react';
import { COUPLE_DATA } from '../data/weddingData';
import { Tilt3DCard } from './Tilt3DCard';
import { BrassLamp, HangingGarlands, SacredKalash } from './FestiveDecor';
import { BouncyLetters } from './BouncyLetters';

interface CoupleCardProps {
  badge: string;
  name: string;
  parents: string;
  hometown: string;
  image: string;
  parallaxY: any;
  delay?: number;
}

const CoupleCard: React.FC<CoupleCardProps> = ({
  badge,
  name,
  parents,
  hometown,
  image,
  parallaxY,
  delay = 0,
}) => (
  <motion.div
    style={{ y: parallaxY }}
    initial={{ opacity: 0, y: 40, rotateX: 8 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    className="group w-full"
  >
    <Tilt3DCard maxTilt={8}>
      <div className="festive-glass rounded-[34px] p-6 sm:p-8 flex flex-col items-center text-center relative overflow-hidden">
        <span className="font-pop text-xl sm:text-2xl font-bold text-[#FFE57F] drop-shadow">
          {badge}
        </span>

        {/* Baroque Gold-Framed Couple Portrait */}
        <div className="relative my-5 w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-[#FFE270]/30 blur-2xl group-hover:bg-[#FFE270]/45 transition-colors"
          />
          <img
            src={image}
            alt={`${badge} - ${name}`}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.42)] transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <h3 className="font-pop text-3xl sm:text-4xl font-bold text-3d-teal leading-tight">
          {name}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-[#FFF8E1] font-medium leading-relaxed max-w-xs">
          {parents}
        </p>

        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#04454D] bg-[#FFF8DC] px-4 py-1.5 rounded-full shadow">
          <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
          {hometown}
        </div>
      </div>
    </Tilt3DCard>
  </motion.div>
);

export const CoupleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const brideY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const groomY = useTransform(scrollYProgress, [0, 1], [-18, 32]);

  return (
    <section
      ref={sectionRef}
      style={{ perspective: 1200 }}
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden bg-[linear-gradient(170deg,#0892A2_0%,#066A78_52%,#044552_100%)]"
    >
      {/* Hanging Garlands & Bottom Lamps/Kalash */}
      <HangingGarlands />
      <div className="pointer-events-none hidden sm:block absolute bottom-4 left-8 z-10 scale-90">
        <BrassLamp />
      </div>
      <div className="pointer-events-none hidden sm:block absolute bottom-4 right-8 z-10 scale-90">
        <SacredKalash />
      </div>

      {/* Soft Radial Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(125,249,255,0.22)_0%,transparent_60%)]"
      />

      <div className="relative z-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-white/15 border border-white/40 text-[#FFF5C0] font-display text-[11px] tracking-[0.28em] uppercase mb-3">
            Two Hearts, One Forever
          </span>
          <h2 className="font-pop text-4xl sm:text-5xl md:text-6xl font-bold text-3d-teal">
            <BouncyLetters
              text="Meet the Bride & Groom"
              stepDelay={0.032}
              viewportTrigger
            />
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#E0F7FA]">
            Brought together by love, blessed by both families, and ready to begin their forever in Kakinada.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-11 gap-8 md:gap-4 items-center">
          <div className="md:col-span-5">
            <CoupleCard
              badge="Meet Bride"
              name={COUPLE_DATA.bride.firstName}
              parents={COUPLE_DATA.bride.parents}
              hometown={COUPLE_DATA.bride.hometown}
              image={COUPLE_DATA.bride.image}
              parallaxY={brideY}
              delay={0.05}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-1 flex flex-col items-center justify-center"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF4D6D] to-[#B30024] border-2 border-[#FFE082] shadow-xl flex items-center justify-center text-white">
              <Heart className="w-6 h-6 fill-current" />
            </div>
          </motion.div>

          <div className="md:col-span-5">
            <CoupleCard
              badge="Meet Groom"
              name={COUPLE_DATA.groom.firstName}
              parents={COUPLE_DATA.groom.parents}
              hometown={COUPLE_DATA.groom.hometown}
              image={COUPLE_DATA.groom.image}
              parallaxY={groomY}
              delay={0.15}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
