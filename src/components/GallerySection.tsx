import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/weddingData';
import { OrnamentDivider } from './OrnamentDivider';
import { HangingDhandaSet } from './HangingDhandaSet';
import { BouncyLetters } from './BouncyLetters';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-22, 24]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [42, -24]);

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

  const colA = GALLERY_PHOTOS.filter((_, i) => i % 3 === 0);
  const colB = GALLERY_PHOTOS.filter((_, i) => i % 3 === 1);
  const colC = GALLERY_PHOTOS.filter((_, i) => i % 3 === 2);

  const renderColumn = (items: typeof GALLERY_PHOTOS, yTransform: any) => (
    <motion.div style={{ y: yTransform }} className="space-y-5">
      {items.map((photo) => {
        const realIdx = GALLERY_PHOTOS.findIndex((p) => p.id === photo.id);
        return (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onClick={() => setSelectedIndex(realIdx)}
            className="group relative rounded-3xl overflow-hidden border-2 border-[#FFE082]/50 shadow-[0_22px_50px_rgba(0,0,0,0.35)] bg-[#043C44] cursor-pointer"
          >
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
              <div className="self-end w-10 h-10 rounded-full bg-white/25 backdrop-blur-md border border-white/45 flex items-center justify-center text-white">
                <ZoomIn className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="font-script text-2xl text-[#FFE082] block">
                  {photo.caption}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden bg-[linear-gradient(175deg,#07808E_0%,#055662_55%,#033841_100%)] text-white">
      <HangingDhandaSet />

      <div className="relative z-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 px-12 sm:px-16"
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

        <div
          ref={gridRef}
          className="hidden md:grid md:grid-cols-3 gap-6 items-start py-6"
        >
          {renderColumn(colA, col1Y)}
          {renderColumn(colB, col2Y)}
          {renderColumn(colC, col3Y)}
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:hidden">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
              onClick={() => setSelectedIndex(idx)}
              className={`group relative rounded-2xl overflow-hidden border-2 border-[#FFE082]/45 shadow-xl bg-[#043C44] cursor-pointer ${
                idx % 3 === 0 ? 'col-span-2 aspect-[16/10]' : 'col-span-1 aspect-[4/5]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(null);
              }}
              aria-label="Close photo lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-50 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            >
              <motion.img
                key={selectedIndex}
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ duration: 0.28 }}
                src={GALLERY_PHOTOS[selectedIndex].src}
                alt={GALLERY_PHOTOS[selectedIndex].alt}
                className="max-w-full max-h-[75vh] object-contain rounded-2xl border-2 border-[#FFE082]/60 shadow-2xl"
              />
              <p className="mt-4 font-script text-3xl text-[#FFE082]">
                {GALLERY_PHOTOS[selectedIndex].caption}
              </p>
              <span className="mt-1 text-xs font-display tracking-[0.24em] text-[#D7ECEF]">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-50 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
