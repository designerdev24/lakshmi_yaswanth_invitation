import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/weddingData';
import { OrnamentDivider } from './OrnamentDivider';
import { HangingDhandaSet } from './HangingDhandaSet';
import { BouncyLetters } from './BouncyLetters';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % GALLERY_PHOTOS.length : 0
    );
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null
        ? (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        : 0
    );
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    },
    [selectedIndex, handleNext, handlePrev]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden bg-[linear-gradient(175deg,#07808E_0%,#055662_55%,#033841_100%)] text-white">
      <HangingDhandaSet />

      <div className="relative z-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 px-12 sm:px-16"
        >
          <span className="font-display text-[11px] tracking-[0.32em] uppercase text-[#FFE082]">
            Captured Forever
          </span>
          <h2 className="mt-2 font-pop text-4xl sm:text-5xl md:text-6xl font-bold text-3d-teal">
            <BouncyLetters
              text="Our Cherished Moments"
              stepDelay={0.032}
              viewportTrigger
            />
          </h2>
          <OrnamentDivider className="mt-5" />
        </motion.div>

        {/* Responsive Asymmetric Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[155px] sm:auto-rows-[190px] lg:auto-rows-[210px] gap-3 sm:gap-4">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: (idx % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${photo.alt}`}
              className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#FFE8A3]/55 hover:border-[#FFE8A3] shadow-[0_18px_45px_rgba(0,0,0,0.35)] bg-[#043C44] cursor-pointer text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE8A3] ${photo.bentoClass}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  photo.objectPositionClass ?? 'object-center'
                } transition-transform duration-700 ease-out group-hover:scale-105`}
              />

              {/* Subtle Hover Sheen & Zoom Badge (No Text Below Images) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#032328]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-start justify-end p-3 sm:p-4"
              >
                <span className="w-9 h-9 rounded-full bg-[#0D4B12]/80 backdrop-blur-md border border-[#FFE8A3]/65 flex items-center justify-center text-[#FFF5B8] shadow-md transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Theme-Matched Photo Lightbox Preview */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#021C20]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 select-none"
          >
            {/* Top-Left Counter Pill */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-50 px-3.5 py-1.5 rounded-full bg-[#0D4B12]/85 backdrop-blur-md border border-[#FFE8A3]/65 text-xs font-display tracking-[0.22em] text-[#FFF5B8] shadow-lg">
              {selectedIndex + 1} / {GALLERY_PHOTOS.length}
            </div>

            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(null);
              }}
              aria-label="Close photo lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-11 h-11 rounded-full bg-[#0D4B12]/85 hover:bg-[#0D4B12] backdrop-blur-md text-[#FFF5B8] border border-[#FFE8A3]/65 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Photo Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0D4B12]/85 hover:bg-[#0D4B12] backdrop-blur-md text-[#FFF5B8] border border-[#FFE8A3]/65 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Framed Preview Image (No Text Below Image) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[86vh] w-full flex items-center justify-center px-10 sm:px-16"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIndex}
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-[3px] border-[#FFE8A3]/80 shadow-[0_28px_80px_rgba(0,0,0,0.65),0_0_36px_rgba(255,224,130,0.2)] bg-[#043C44]"
                >
                  <img
                    src={GALLERY_PHOTOS[selectedIndex].src}
                    alt={GALLERY_PHOTOS[selectedIndex].alt}
                    className="block max-w-full max-h-[80vh] w-auto h-auto object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Photo Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0D4B12]/85 hover:bg-[#0D4B12] backdrop-blur-md text-[#FFF5B8] border border-[#FFE8A3]/65 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
