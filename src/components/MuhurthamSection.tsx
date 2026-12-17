import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { buildGoogleCalendarUrl, COUPLE_DATA } from '../data/weddingData';
import { Tilt3DCard } from './Tilt3DCard';
import { BananaLeafFeast, HangingGarlands } from './FestiveDecor';
import { BouncyLetters } from './BouncyLetters';

export const MuhurthamSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const feastY = useTransform(scrollYProgress, [0, 1], [30, -18]);
  const cardScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.01, 0.97]);

  const calendarUrl = buildGoogleCalendarUrl({
    title: 'Sumuhurtham — Lakshmi & Yaswanth Wedding',
    details: `${COUPLE_DATA.muhurtham.panchangam}. Ceremony at ${COUPLE_DATA.muhurtham.timeHeadline} (${COUPLE_DATA.muhurtham.subNote}).`,
    location: `${COUPLE_DATA.muhurtham.venueName}, ${COUPLE_DATA.muhurtham.address}`,
    isoStart: COUPLE_DATA.muhurtham.isoStart,
    isoEnd: COUPLE_DATA.muhurtham.isoEnd,
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-[linear-gradient(170deg,#0E7A65_0%,#095547_55%,#05372E_100%)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-40 sunburst-rays opacity-35"
      />
      <HangingGarlands />

      <motion.div
        style={{ scale: cardScale }}
        className="relative z-20 max-w-3xl mx-auto"
      >
        <Tilt3DCard maxTilt={5} className="group">
          <div className="festive-glass rounded-[36px] p-7 sm:p-12 text-center relative overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-[#FFE082]/45 text-[#FFF3B8] font-display text-[11px] tracking-[0.26em] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Auspicious Muhurtham &amp; Venue
              </span>

              <h2 className="mt-4 font-pop text-4xl sm:text-5xl md:text-6xl font-bold text-3d-gold">
                <BouncyLetters
                  text="The Sacred Sumuhurtham"
                  stepDelay={0.032}
                  viewportTrigger
                />
              </h2>

              <p className="mt-3 font-display text-sm sm:text-lg tracking-[0.16em] uppercase text-[#FFF3B8]">
                {COUPLE_DATA.muhurtham.dateHeadline}
              </p>

              {/* Big 3D Muhurtham Clock Badge */}
              <div className="inline-flex items-center gap-3 px-7 py-3.5 my-4 rounded-2xl bg-[#043028]/70 border border-[#FFE082]/50 shadow-inner">
                <Clock className="w-6 h-6 text-[#FFE57F]" />
                <span className="font-pop text-3xl sm:text-5xl font-bold text-[#FFE57F]">
                  {COUPLE_DATA.muhurtham.timeHeadline}
                </span>
              </div>

              <p className="font-serif italic text-lg sm:text-xl text-[#E6FFF8]">
                ({COUPLE_DATA.muhurtham.subNote})
              </p>

              {/* Vedic Astrological Details */}
              <div className="mt-5 px-5 py-3.5 rounded-2xl bg-[#042A23]/60 border border-[#FFE082]/25 max-w-xl mx-auto">
                <div className="text-[10px] font-display tracking-[0.24em] uppercase text-[#FFE082] mb-1">
                  Vedic Panchangam
                </div>
                <p className="text-xs sm:text-sm text-[#E0F7F1] leading-relaxed">
                  {COUPLE_DATA.muhurtham.panchangam}
                </p>
              </div>

              {/* Venue Details */}
              <div className="mt-7 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[#FFE082] font-display text-xs tracking-[0.24em] uppercase">
                  <MapPin className="w-4 h-4" />
                  Venue &amp; Traditional Feast
                </div>
                <h3 className="font-pop text-2xl sm:text-3xl font-bold text-white">
                  {COUPLE_DATA.muhurtham.venueName}
                </h3>
                <p className="text-sm text-[#D1FAE5] max-w-md mx-auto">
                  {COUPLE_DATA.muhurtham.address}
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href={COUPLE_DATA.muhurtham.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#064E3B] font-pop text-xs sm:text-sm font-bold tracking-wide uppercase shadow-lg hover:bg-[#FFF8DC] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D97706]" />
                  Open Google Maps
                </a>
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#FFE082]/60 bg-[#043028]/55 hover:bg-[#043028]/80 text-white font-pop text-xs sm:text-sm font-bold tracking-wide uppercase transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#FFE57F]" />
                  Save Muhurtham
                </a>
              </div>

              {/* Traditional Banana-Leaf Feast Visual from Video */}
              <motion.div style={{ y: feastY }} className="mt-8 pt-2">
                <BananaLeafFeast />
              </motion.div>
            </motion.div>
          </div>
        </Tilt3DCard>
      </motion.div>
    </section>
  );
};
