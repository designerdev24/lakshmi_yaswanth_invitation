import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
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
  const [revealMain, setRevealMain] = useState(false);
  const [heroAnimate, setHeroAnimate] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const handleStartOpen = () => {
    setRevealMain(true);
    setPlayMusic(true);
    // Start Hero entrance sequence just as UBG/BBG cross-fade opens into Hero
    window.setTimeout(() => {
      setHeroAnimate(true);
    }, 850);
  };

  const handleCompleteOpen = () => {
    setShowLanding(false);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#466D13] text-white overflow-x-hidden">
      {/* Top Gold Foil Scroll Progress Indicator */}
      {!showLanding && (
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 inset-x-0 h-[3px] z-50 bg-gradient-to-r from-[#FFF5B8] via-[#FFD15C] to-[#FF8800]"
        />
      )}

      {/* Main Wedding Invitation (Revealed smoothly underneath as UBG & BBG dissolve) */}
      {revealMain && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="relative w-full"
        >
          {/* Ambient Falling Cream & Pink Petals */}
          <FlowerShower
            palette="cream-pink"
            count={22}
            className="fixed inset-0"
            zIndexClass="z-30"
          />

          <HeroSection animateEntrance={heroAnimate} />
          <ScratchDateCard />
          <CoupleSection />
          <MuhurthamSection />
          <EventsTimelineSection />
          <GallerySection />
          <FooterSection />

          <MusicPlayer autoPlay={playMusic} />
        </motion.main>
      )}

      {/* Initial Launch Envelope Screen (UBG + BBG) */}
      {showLanding && (
        <LandingPortal
          onStartOpen={handleStartOpen}
          onCompleteOpen={handleCompleteOpen}
        />
      )}
    </div>
  );
}
