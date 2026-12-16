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
import { HangingGarlands } from './FestiveDecor';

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
      <HangingGarlands />

      <div className="relative z-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="font-display text-[11px] tracking-[0.3em] uppercase text-[#B45309] font-bold">
            Five Days of Festivities
          </span>
          <h2 className="mt-2 font-pop text-4xl sm:text-5xl md:text-6xl font-bold text-[#076B75]">
            Wedding Celebrations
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
              className="relative w-full max-w-lg rounded-[32px] ivory-card-luxury overflow-hidden shadow-2xl my-auto text-[#2A1D17]"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close ceremony details"
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#9A2E07] border border-[#D97706]/40 flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-72 w-full bg-[#F3DFB8]">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="font-display text-[10px] tracking-[0.24em] uppercase text-[#FFE082]">
                    {selectedEvent.dayLabel} • {selectedEvent.dateDisplay}
                  </span>
                  <h3 className="font-pop text-3xl sm:text-4xl font-bold">
                    {selectedEvent.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5 text-center">
                <p className="text-sm text-[#4F3B30] leading-relaxed">
                  {selectedEvent.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <div className="rounded-2xl bg-white/75 border border-[#D97706]/30 p-3.5">
                    <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#B45309] font-bold">
                      Date &amp; Time
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#9A2E07]">
                      {selectedEvent.dateDisplay}
                    </div>
                    <div className="text-xs text-[#3D2B1F]">{selectedEvent.time}</div>
                  </div>

                  <div className="rounded-2xl bg-white/75 border border-[#D97706]/30 p-3.5">
                    <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#B45309] font-bold inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Suggested Attire
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#076B75]">
                      {selectedEvent.attire}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/75 border border-[#D97706]/30 p-4 text-center">
                  <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#B45309] font-bold">
                    Venue
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#2A1D17]">
                    {selectedEvent.addressLines.join(', ')}
                  </div>
                </div>

                <OrnamentDivider tone="dark" />

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedEvent.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-full bg-[#076B75] hover:bg-[#05525A] text-white font-pop text-xs font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-md transition-colors"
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
                    className="flex-1 py-3 px-5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-pop text-xs font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <Calendar className="w-4 h-4 text-[#FFE082]" />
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
