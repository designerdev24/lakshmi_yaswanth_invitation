import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { LandingPortal } from './components/LandingPortal';
import { FlowerShower } from './components/FlowerShower';
import { HeroSection } from './components/HeroSection';
import { ScratchDateCard } from './components/ScratchDateCard';
import { CoupleSection } from './components/CoupleSection';
import { MuhurthamSection } from './components/MuhurthamSection';
import { EventsTimelineSection } from './components/EventsTimelineSection';
import { GallerySection } from './components/GallerySection';
import { FooterSection } from './components/FooterSection';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [playMusic, setPlayMusic] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const handleOpenInvitation = () => {
    setShowLanding(false);
    setPlayMusic(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0B4F30] text-white overflow-x-hidden">
      {/* Top Gold Foil Scroll Progress Indicator */}
      {!showLanding && (
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 inset-x-0 h-[3px] z-50 bg-gradient-to-r from-[#FFF5B8] via-[#FFD15C] to-[#FF8800]"
        />
      )}

      {/* Interactive 3D Banana-Leaf & Garland Landing Gate */}
      <AnimatePresence mode="wait">
        {showLanding && <LandingPortal onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      {/* Main Festive English Wedding Invitation */}
      {!showLanding && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-full"
        >
          {/* Ambient Falling Rose, Gold, Marigold & Jasmine Petals */}
          <FlowerShower count={24} className="fixed inset-0" zIndexClass="z-30" />

          <HeroSection />
          <ScratchDateCard />
          <CoupleSection />
          <MuhurthamSection />
          <EventsTimelineSection />
          <GallerySection />
          <FooterSection />

          <MusicPlayer autoPlay={playMusic} />
        </motion.main>
      )}
    </div>
  );
}
