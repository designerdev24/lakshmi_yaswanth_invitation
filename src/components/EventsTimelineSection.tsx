import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Calendar, Clock, MapPin, Sparkles, X, ArrowUpRight } from 'lucide-react';
import {
  buildGoogleCalendarUrl,
  WEDDING_EVENTS,
  WeddingEvent,
} from '../data/weddingData';
import { OrnamentDivider } from './OrnamentDivider';
import { Tilt3DCard } from './Tilt3DCard';
import { HangingDhandaSet } from './HangingDhandaSet';
import { BouncyLetters } from './BouncyLetters';
import deepamLeavesImg from '../../assets/Deepam with Banana leaves.png';

export const EventsTimelineSection: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<WeddingEvent | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 30%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') setSelectedEvent(null);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden bg-[linear-gradient(180deg,#FFF8E8_0%,#FCEFD1_100%)] text-[#2A1D17]">
      <HangingDhandaSet />

      <div className="relative z-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16 px-12 sm:px-16"
        >
          <span className="font-display text-[11px] tracking-[0.3em] uppercase text-[#B45309] font-bold">
            Five Days of Festivities
          </span>
          <h2 className="mt-2 font-pop text-4xl sm:text-5xl md:text-6xl font-bold text-[#076B75]">
            <BouncyLetters
              text="Wedding Celebrations"
              stepDelay={0.035}
              viewportTrigger
            />
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E4A3E] font-medium">
            Tap any celebration card to explore timings, dress-code vibes, Google Maps directions, and calendar invites.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[3px] bg-[#E5C158]/35 rounded-full" />
          <motion.div
            style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[3px] bg-gradient-to-b from-[#078B97] via-[#F59E0B] to-[#C2410C] rounded-full"
          />

          <div className="space-y-12 sm:space-y-16">
            {WEDDING_EVENTS.map((ev, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 38, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ perspective: 1100 }}
                  className="relative pl-12 md:pl-0 md:grid md:grid-cols-12 md:gap-8 items-center"
                >
                  <div className="absolute left-[8px] md:left-1/2 md:-translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-20 w-4 h-4 rounded-full bg-[#D97706] ring-4 ring-[#FFF8E8] border border-white shadow-md" />

                  <div
                    className={`md:col-span-6 ${
                      isEven ? 'md:col-start-1 md:pr-6' : 'md:col-start-7 md:pl-6'
                    }`}
                  >
                    <Tilt3DCard maxTilt={6} className="group">
                      <div
                        onClick={() => setSelectedEvent(ev)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedEvent(ev);
                          }
                        }}
                        className="ivory-card-luxury rounded-[28px] overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#D97706]"
                      >
                        <div className="grid grid-cols-12">
                          <div className="col-span-5 relative min-h-[215px] sm:min-h-[240px] overflow-hidden bg-[#F3DFB8]">
                            <img
                              src={ev.image}
                              alt={ev.title}
                              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                              loading="lazy"
                            />
                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#076B75] text-white font-pop text-[10px] font-bold tracking-wider uppercase shadow">
                              {ev.shortDate}
                            </div>
                          </div>

                          <div className="col-span-7 p-4 sm:p-6 flex flex-col justify-between text-left">
                            <div>
                              <span className="font-display text-[10px] tracking-[0.18em] uppercase text-[#B45309] font-bold">
                                {ev.dayLabel}
                              </span>
                              <h3 className="mt-1 font-pop text-2xl sm:text-3xl font-bold text-[#9A2E07] leading-tight">
                                {ev.title}
                              </h3>
                              <p className="text-xs text-[#6B5446] italic mt-0.5">
                                {ev.subtitle}
                              </p>

                              <div className="mt-3 space-y-1.5 text-xs text-[#2A1D17]">
                                <div className="flex items-center gap-1.5 font-semibold">
                                  <Clock className="w-3.5 h-3.5 text-[#076B75] shrink-0" />
                                  <span>{ev.time}</span>
                                </div>
                                <div className="flex items-start gap-1.5 text-[#5E4A3E]">
                                  <MapPin className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                                  <span>{ev.venueName}, Kakinada</span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-4 pt-3 border-t border-[#D97706]/20 flex items-center justify-between">
                              <span className="text-[11px] font-semibold text-[#076B75] truncate pr-2">
                                {ev.attire}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-pop font-bold uppercase text-[#9A2E07] shrink-0">
                                Open
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 24 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background:
                  'linear-gradient(175deg, #FFCA05 0%, #FFB000 34%, #F58600 72%, #D65200 100%)',
              }}
              className="relative w-full max-w-lg rounded-[32px] border-[3px] border-[#FFE8A3] ring-1 ring-[#9A3412]/30 overflow-hidden shadow-[0_30px_80px_rgba(79,28,3,0.55),0_0_32px_rgba(255,232,163,0.3)] my-auto text-white"
            >
              {/* Side Decor: Deepam with Banana Leaves on both corners */}
              {(['left', 'right'] as const).map((side) => {
                const isLeft = side === 'left';
                return (
                  <motion.div
                    key={`${selectedEvent.id}-${side}`}
                    initial={{ x: isLeft ? -48 : 48, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 140,
                      damping: 18,
                      delay: 0.08,
                    }}
                    className={`pointer-events-none absolute bottom-0 ${
                      isLeft ? 'left-0' : 'right-0'
                    } z-10 flex items-end`}
                  >
                    <img
                      src={deepamLeavesImg}
                      alt=""
                      className={`h-[260px] sm:h-[310px] w-auto object-contain object-bottom ${
                        isLeft ? '' : '-scale-x-100'
                      } opacity-95 drop-shadow-[0_10px_20px_rgba(79,28,3,0.4)]`}
                    />
                  </motion.div>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close ceremony details"
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#0D4B12]/85 hover:bg-[#0D4B12] backdrop-blur-md text-[#FFF5B8] border border-[#FFE8A3]/70 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Framed Event Header Image */}
              <div className="relative z-20 px-5 pt-5 sm:px-7 sm:pt-7">
                <div className="relative h-56 sm:h-64 w-full rounded-[22px] overflow-hidden border-2 border-[#FFE8A3]/80 bg-[#0D4B12]/30 shadow-[0_14px_32px_rgba(79,28,3,0.38)]">
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09360D]/90 via-[#09360D]/20 to-transparent" />
                  <div className="absolute bottom-3.5 left-5 right-5 text-left text-white">
                    <h3 className="font-pop text-3xl sm:text-4xl font-bold [text-shadow:0_2px_0_#0D4B12,0_6px_14px_rgba(0,0,0,0.45)]">
                      {selectedEvent.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Theme-Matched Content Panel */}
              <div className="relative z-20 p-5 sm:p-7 space-y-4 text-center">
                <p className="rounded-2xl bg-[#0D4B12]/78 backdrop-blur-md border border-[#FFE8A3]/45 px-4 py-3 text-sm text-[#FFFBE6] leading-relaxed shadow-md">
                  {selectedEvent.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <div className="rounded-2xl bg-[#0D4B12]/78 backdrop-blur-md border border-[#FFE8A3]/45 p-3.5 shadow-md">
                    <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#FFE082] font-bold inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Date &amp; Time
                    </div>
                    <div className="mt-1 text-sm font-bold text-white">
                      {selectedEvent.dateDisplay}
                    </div>
                    <div className="text-xs text-[#FFF5C0]">{selectedEvent.time}</div>
                  </div>

                  <div className="rounded-2xl bg-[#0D4B12]/78 backdrop-blur-md border border-[#FFE8A3]/45 p-3.5 shadow-md">
                    <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#FFE082] font-bold inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Suggested Attire
                    </div>
                    <div className="mt-1 text-sm font-bold text-white">
                      {selectedEvent.attire}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0D4B12]/78 backdrop-blur-md border border-[#FFE8A3]/45 p-3.5 text-center shadow-md">
                  <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#FFE082] font-bold inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    Venue
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {selectedEvent.addressLines.join(', ')}
                  </div>
                </div>

                <OrnamentDivider tone="gold" />

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedEvent.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-full bg-[linear-gradient(135deg,#11631A_0%,#0D4B12_100%)] hover:brightness-110 text-[#FFF8DC] border border-[#FFE8A3]/65 font-pop text-xs font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(6,46,20,0.35)] transition-all"
                  >
                    <MapPin className="w-4 h-4 text-[#FFE082]" />
                    Get Directions
                  </a>
                  <a
                    href={buildGoogleCalendarUrl({
                      title: `${selectedEvent.title} — Lakshmi & Yaswanth`,
                      details: `${selectedEvent.subtitle}. ${selectedEvent.description} Attire: ${selectedEvent.attire}.`,
                      location: selectedEvent.addressLines.join(', '),
                      isoStart: selectedEvent.isoStart,
                      isoEnd: selectedEvent.isoEnd,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-full bg-[linear-gradient(135deg,#FFF1A8_0%,#F59E0B_100%)] hover:brightness-105 text-[#3D1A04] border border-[#FFFBE6]/80 font-pop text-xs font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(92,28,0,0.3)] transition-all"
                  >
                    <Calendar className="w-4 h-4 text-[#0D4B12]" />
                    Add to Calendar
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
