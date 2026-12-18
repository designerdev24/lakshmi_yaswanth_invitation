import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useTransform,
} from 'motion/react';
import { ChevronDown } from 'lucide-react';
import thoranamImg from '../../assets/Thoranam.png';
import hangingFlowersImg from '../../assets/Hanging_flowers.png';
import bananaLeavesImg from '../../assets/Banana leaves.png';
import coupleSketchImg from '../../assets/Couple Sketch.png';
import brideImg from '../../assets/Bride.png';
import groomImg from '../../assets/Groom.png';
import { BouncyLetters } from './BouncyLetters';

interface HeroSectionProps {
  animateEntrance?: boolean;
}

interface RevealStageTransforms {
  thoranamY: MotionValue<string>;
  thoranamOpacity: MotionValue<number>;
  leftLeafX: MotionValue<string>;
  rightLeafX: MotionValue<string>;
  leavesOpacity: MotionValue<number>;
  titleOpacity: MotionValue<number>;
  titleY: MotionValue<number>;
  titleScale: MotionValue<number>;
  imageScale: MotionValue<number>;
  imageY: MotionValue<number>;
  imageOpacity: MotionValue<number>;
}

interface PersonRevealStageProps {
  roleTitle: string;
  personName: string;
  imageSrc: string;
  imageAlt: string;
  titleActive: boolean;
  transforms: RevealStageTransforms;
}

const PersonRevealStage: React.FC<PersonRevealStageProps> = ({
  roleTitle,
  personName,
  imageSrc,
  imageAlt,
  titleActive,
  transforms,
}) => (
  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between">
    {/* Top Thoranam + Hanging Flowers */}
    <motion.div
      style={{ y: transforms.thoranamY, opacity: transforms.thoranamOpacity }}
      className="relative z-30 w-full"
    >
      <img
        src={thoranamImg}
        alt="Festive Mango Leaf Thoranam"
        className="block w-full h-auto drop-shadow-[0_10px_18px_rgba(20,40,6,0.35)]"
      />
      <img
        src={hangingFlowersImg}
        alt=""
        className="absolute top-[14px] sm:top-[18px] left-[2.5%] z-20 w-[7.5%] max-w-[36px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]"
      />
      <img
        src={hangingFlowersImg}
        alt=""
        className="absolute top-[14px] sm:top-[18px] right-[2.5%] z-20 w-[7.5%] max-w-[36px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]"
      />
    </motion.div>

    {/* Left Banana Leaves */}
    <motion.div
      style={{ x: transforms.leftLeafX, opacity: transforms.leavesOpacity }}
      className="absolute inset-y-0 left-0 z-10 flex items-center"
    >
      <img
        src={bananaLeavesImg}
        alt=""
        className="h-[88dvh] max-h-[780px] w-auto object-contain object-left drop-shadow-[8px_0_16px_rgba(14,32,4,0.3)]"
      />
    </motion.div>

    {/* Right Banana Leaves */}
    <motion.div
      style={{ x: transforms.rightLeafX, opacity: transforms.leavesOpacity }}
      className="absolute inset-y-0 right-0 z-10 flex items-center"
    >
      <img
        src={bananaLeavesImg}
        alt=""
        className="h-[88dvh] max-h-[780px] w-auto object-contain object-right -scale-x-100 drop-shadow-[8px_0_16px_rgba(14,32,4,0.3)]"
      />
    </motion.div>

    {/* Title: enters alone with BouncyLetters, then shrinks & moves up */}
    <motion.div
      style={{
        opacity: transforms.titleOpacity,
        y: transforms.titleY,
        scale: transforms.titleScale,
        transformOrigin: 'top center',
      }}
      className="relative z-20 mt-1 sm:mt-2 px-12 flex flex-col items-center text-center"
    >
      <p className="font-pop text-[20px] sm:text-[24px] font-bold leading-tight text-[#0D4B12] paint-order-stroke [-webkit-text-stroke:2.5px_#ffffff] drop-shadow-[0_2px_4px_rgba(13,75,18,0.18)]">
        <BouncyLetters
          text={roleTitle}
          baseDelay={0.05}
          stepDelay={0.045}
          active={titleActive}
        />
      </p>

      <h2 className="mt-0.5 font-pop text-[44px] sm:text-[52px] font-bold leading-tight text-[#0D4B12] paint-order-stroke [-webkit-text-stroke:3.5px_#ffffff] drop-shadow-[0_3px_6px_rgba(13,75,18,0.22)]">
        <BouncyLetters
          text={personName}
          baseDelay={0.42}
          stepDelay={0.06}
          active={titleActive}
        />
      </h2>
    </motion.div>

    {/* Full-length Portrait: zooms out from close-up to fit cleanly down to the bottom edge */}
    <motion.div
      style={{
        scale: transforms.imageScale,
        y: transforms.imageY,
        opacity: transforms.imageOpacity,
        transformOrigin: 'center 35%',
      }}
      className="relative z-20 w-full flex-1 min-h-0 flex items-end justify-center pb-0 px-8"
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        className="h-full max-h-[67dvh] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(14,30,4,0.42)]"
      />
    </motion.div>
  </div>
);

type StageIndex = 0 | 1 | 2;

const waitMs = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export const HeroSection: React.FC<HeroSectionProps> = ({
  animateEntrance = true,
}) => {
  const progress = useMotionValue(0);
  const stageRef = useRef<StageIndex>(0);
  const isTransitioningRef = useRef(false);
  const heroReadyRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const activeRunIdRef = useRef(0);

  const [brideTitleActive, setBrideTitleActive] = useState(false);
  const [groomTitleActive, setGroomTitleActive] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(false);

  // Mark Hero ready to swipe once its entrance letters have landed
  useEffect(() => {
    if (!animateEntrance) {
      heroReadyRef.current = false;
      setShowScrollHint(false);
      return;
    }
    const timer = window.setTimeout(() => {
      heroReadyRef.current = true;
      if (stageRef.current === 0 && !isTransitioningRef.current) {
        setShowScrollHint(true);
      }
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [animateEntrance]);

  // Choreographed single-swipe transition between Hero (0), Bride (1), and Groom (2)
  const runStageTransition = useCallback(
    async (targetStage: StageIndex) => {
      if (isTransitioningRef.current || targetStage === stageRef.current) return;

      const currentStage = stageRef.current;
      const runId = ++activeRunIdRef.current;
      isTransitioningRef.current = true;
      setShowScrollHint(false);

      const isCancelled = () => activeRunIdRef.current !== runId;

      try {
        if (currentStage === 0 && targetStage === 1) {
          setBrideTitleActive(false);
          // 1. Hero exits cleanly
          await animate(progress, 0.22, { duration: 0.78, ease: [0.4, 0, 0.2, 1] });
          if (isCancelled()) return;

          // 2. Meet The Bride title enters alone and holds for BouncyLetters to finish
          setBrideTitleActive(true);
          await animate(progress, 0.30, { duration: 0.22, ease: 'easeOut' });
          if (isCancelled()) return;

          await waitMs(1020);
          if (isCancelled()) return;

          // 3. Thoranam, leaves, title shrink-up, and Bride portrait zoom-out settle
          await animate(progress, 0.50, { duration: 1.05, ease: [0.22, 1, 0.36, 1] });
          if (isCancelled()) return;

          stageRef.current = 1;
        } else if (currentStage === 1 && targetStage === 2) {
          setGroomTitleActive(false);
          // 1. Bride exits cleanly
          await animate(progress, 0.72, { duration: 0.78, ease: [0.4, 0, 0.2, 1] });
          if (isCancelled()) return;

          setBrideTitleActive(false);

          // 2. Meet The Groom title enters alone and holds for BouncyLetters to finish
          setGroomTitleActive(true);
          await animate(progress, 0.80, { duration: 0.22, ease: 'easeOut' });
          if (isCancelled()) return;

          await waitMs(1100);
          if (isCancelled()) return;

          // 3. Thoranam, leaves, title shrink-up, and Groom portrait zoom-out settle
          await animate(progress, 1.0, { duration: 1.05, ease: [0.22, 1, 0.36, 1] });
          if (isCancelled()) return;

          stageRef.current = 2;
        } else if (currentStage === 2 && targetStage === 1) {
          setBrideTitleActive(true);
          await animate(progress, 0.50, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
          if (isCancelled()) return;
          setGroomTitleActive(false);
          stageRef.current = 1;
        } else if (currentStage === 1 && targetStage === 0) {
          await animate(progress, 0.0, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
          if (isCancelled()) return;
          setBrideTitleActive(false);
          stageRef.current = 0;
          if (heroReadyRef.current) {
            setShowScrollHint(true);
          }
        }
      } finally {
        if (activeRunIdRef.current === runId) {
          isTransitioningRef.current = false;
          // Brief inertia guard so a single swipe/trackpad flick never double-advances
          cooldownUntilRef.current = Date.now() + 320;
        }
      }
    },
    [progress]
  );

  // Cancel any in-flight sequence on unmount
  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
    };
  }, []);

  // Capture single swipe / wheel / arrow-key gestures while in Hero -> Bride -> Groom stages
  useEffect(() => {
    let touchStartY = 0;
    let touchTracking = false;
    let touchConsumed = false;

    const handleDirection = (dir: 'down' | 'up'): boolean => {
      const stage = stageRef.current;

      // Only intercept when at the top Hero/Bride/Groom viewport
      if (window.scrollY > 8) return false;

      if (isTransitioningRef.current) return true;
      if (Date.now() < cooldownUntilRef.current) return true;

      if (dir === 'down') {
        if (stage === 0) {
          if (heroReadyRef.current) {
            void runStageTransition(1);
          }
          return true;
        }
        if (stage === 1) {
          void runStageTransition(2);
          return true;
        }
        // Stage 2 (Groom) scrolling down releases cleanly to ScratchDateCard below
        return false;
      }

      // Scrolling up while at top of HeroSection
      if (stage === 2) {
        void runStageTransition(1);
        return true;
      }
      if (stage === 1) {
        void runStageTransition(0);
        return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      const shouldIntercept = handleDirection(e.deltaY > 0 ? 'down' : 'up');
      if (shouldIntercept) {
        e.preventDefault();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchTracking = window.scrollY <= 8;
      touchConsumed = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchTracking || e.touches.length !== 1) return;
      const deltaY = touchStartY - e.touches[0].clientY; // > 0 = swipe up (scroll down)
      if (Math.abs(deltaY) < 6) return;
      const stage = stageRef.current;

      // Allow native downward scroll once Groom stage is complete
      if (stage === 2 && deltaY > 0 && !isTransitioningRef.current) {
        return;
      }
      // Allow native top rubber-band when already at Hero resting state swiping down
      if (stage === 0 && deltaY < 0 && !isTransitioningRef.current) {
        return;
      }

      e.preventDefault();

      if (touchConsumed || Math.abs(deltaY) < 24) return;
      touchConsumed = true;
      handleDirection(deltaY > 0 ? 'down' : 'up');
    };

    const onTouchEnd = () => {
      touchTracking = false;
      touchConsumed = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        if (handleDirection('down')) e.preventDefault();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (handleDirection('up')) e.preventDefault();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [runStageTransition]);

  // 1. Hero exit transforms (0.00 -> 0.22)
  const heroThoranamY = useTransform(progress, [0, 0.20], ['0%', '-125%']);
  const heroThoranamOpacity = useTransform(progress, [0.08, 0.22], [1, 0]);
  const heroLeftLeafX = useTransform(progress, [0, 0.20], ['0%', '-115%']);
  const heroRightLeafX = useTransform(progress, [0, 0.20], ['0%', '115%']);
  const heroLeavesOpacity = useTransform(progress, [0.07, 0.20], [1, 0]);
  const heroNamesY = useTransform(progress, [0, 0.16], [0, -28]);
  const heroNamesOpacity = useTransform(progress, [0, 0.15], [1, 0]);
  const heroCoupleScale = useTransform(progress, [0.02, 0.22], [1, 1.38]);
  const heroCoupleOpacity = useTransform(progress, [0.04, 0.22], [1, 0]);

  // 2. Meet The Bride transforms: title alone (0.22 -> 0.30), reveal (0.30 -> 0.50), exit (0.50 -> 0.72)
  const brideTransforms: RevealStageTransforms = {
    thoranamY: useTransform(progress, [0.30, 0.45, 0.50, 0.70], ['-115%', '0%', '0%', '-125%']),
    thoranamOpacity: useTransform(progress, [0.30, 0.40, 0.58, 0.72], [0, 1, 1, 0]),
    leftLeafX: useTransform(progress, [0.32, 0.47, 0.50, 0.70], ['-105%', '0%', '0%', '-115%']),
    rightLeafX: useTransform(progress, [0.32, 0.47, 0.50, 0.70], ['105%', '0%', '0%', '115%']),
    leavesOpacity: useTransform(progress, [0.32, 0.42, 0.58, 0.70], [0, 1, 1, 0]),
    titleOpacity: useTransform(progress, [0.20, 0.25, 0.50, 0.66], [0, 1, 1, 0]),
    titleY: useTransform(progress, [0.30, 0.46, 0.50, 0.66], [84, 0, 0, -28]),
    titleScale: useTransform(progress, [0.30, 0.46], [1.14, 0.90]),
    imageScale: useTransform(progress, [0.34, 0.50, 0.52, 0.72], [1.42, 1, 1, 1.38]),
    imageY: useTransform(progress, [0.34, 0.50], [28, 0]),
    imageOpacity: useTransform(progress, [0.34, 0.43, 0.54, 0.72], [0, 1, 1, 0]),
  };

  // 3. Meet The Groom transforms: title alone (0.72 -> 0.80), reveal (0.80 -> 1.00)
  const groomTransforms: RevealStageTransforms = {
    thoranamY: useTransform(progress, [0.80, 0.95], ['-115%', '0%']),
    thoranamOpacity: useTransform(progress, [0.80, 0.90], [0, 1]),
    leftLeafX: useTransform(progress, [0.82, 0.97], ['-105%', '0%']),
    rightLeafX: useTransform(progress, [0.82, 0.97], ['105%', '0%']),
    leavesOpacity: useTransform(progress, [0.82, 0.92], [0, 1]),
    titleOpacity: useTransform(progress, [0.70, 0.75], [0, 1]),
    titleY: useTransform(progress, [0.80, 0.96], [84, 0]),
    titleScale: useTransform(progress, [0.80, 0.96], [1.14, 0.90]),
    imageScale: useTransform(progress, [0.84, 1.0], [1.42, 1]),
    imageY: useTransform(progress, [0.84, 1.0], [28, 0]),
    imageOpacity: useTransform(progress, [0.84, 0.93], [0, 1]),
  };

  return (
    <section
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #FBDD33 0%, #F1CC17 26%, #4E8120 62%, #466D13 100%)',
      }}
      className="relative w-full h-[100dvh] flex justify-center overflow-hidden select-none"
    >
      {/* Background Gradient Bloom Reveal */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={
          animateEntrance
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.08 }
        }
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 32%, #FBDD33 0%, #F1CC17 26%, #4E8120 62%, #466D13 100%)',
        }}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Centered Portrait Composition Stage */}
      <div className="relative z-10 w-full max-w-[460px] h-[100dvh] overflow-hidden">
        {/* ================= HERO STAGE ================= */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between">
          {/* Hero Top Thoranam + Hanging Flowers (Exits upward on scroll) */}
          <motion.div
            style={{ y: heroThoranamY, opacity: heroThoranamOpacity }}
            className="relative z-30 w-full"
          >
            <motion.div
              initial={{ y: '-110%', opacity: 0 }}
              animate={
                animateEntrance
                  ? { y: 0, opacity: 1 }
                  : { y: '-110%', opacity: 0 }
              }
              transition={{
                duration: 0.65,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-30 w-full"
            >
              <img
                src={thoranamImg}
                alt="Festive Mango Leaf Thoranam"
                className="block w-full h-auto drop-shadow-[0_10px_18px_rgba(20,40,6,0.35)]"
              />
            </motion.div>

            <motion.div
              initial={{ y: -28, scaleY: 0.45, rotate: 11, opacity: 0 }}
              animate={
                animateEntrance
                  ? {
                      y: [-28, 10, -4, 3, 0],
                      scaleY: [0.45, 1.14, 0.92, 1.04, 0.99, 1],
                      rotate: [11, -7.5, 4.5, -2.2, 0.9, 0],
                      opacity: 1,
                    }
                  : { y: -28, scaleY: 0.45, rotate: 11, opacity: 0 }
              }
              transition={{
                y: { duration: 1.15, delay: 1.0, ease: [0.22, 1, 0.36, 1] },
                scaleY: { duration: 1.2, delay: 1.0, ease: 'easeInOut' },
                rotate: { duration: 1.45, delay: 1.0, ease: 'easeInOut' },
                opacity: { duration: 0.2, delay: 1.0 },
              }}
              style={{ transformOrigin: 'top center' }}
              className="absolute top-[14px] sm:top-[18px] left-[2.5%] z-20 w-[7.5%] max-w-[36px]"
            >
              <motion.img
                src={hangingFlowersImg}
                alt=""
                animate={animateEntrance ? { rotate: [-1.4, 1.4, -1.4] } : undefined}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
                style={{ transformOrigin: 'top center' }}
                className="w-full h-auto drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]"
              />
            </motion.div>

            <motion.div
              initial={{ y: -28, scaleY: 0.45, rotate: -11, opacity: 0 }}
              animate={
                animateEntrance
                  ? {
                      y: [-28, 10, -4, 3, 0],
                      scaleY: [0.45, 1.14, 0.92, 1.04, 0.99, 1],
                      rotate: [-11, 7.5, -4.5, 2.2, -0.9, 0],
                      opacity: 1,
                    }
                  : { y: -28, scaleY: 0.45, rotate: -11, opacity: 0 }
              }
              transition={{
                y: { duration: 1.15, delay: 1.0, ease: [0.22, 1, 0.36, 1] },
                scaleY: { duration: 1.2, delay: 1.0, ease: 'easeInOut' },
                rotate: { duration: 1.45, delay: 1.0, ease: 'easeInOut' },
                opacity: { duration: 0.2, delay: 1.0 },
              }}
              style={{ transformOrigin: 'top center' }}
              className="absolute top-[14px] sm:top-[18px] right-[2.5%] z-20 w-[7.5%] max-w-[36px]"
            >
              <motion.img
                src={hangingFlowersImg}
                alt=""
                animate={animateEntrance ? { rotate: [1.4, -1.4, 1.4] } : undefined}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 2.6 }}
                style={{ transformOrigin: 'top center' }}
                className="w-full h-auto drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]"
              />
            </motion.div>
          </motion.div>

          {/* Hero Left Banana Leaves (Exits left on scroll) */}
          <motion.div
            style={{ x: heroLeftLeafX, opacity: heroLeavesOpacity }}
            className="absolute inset-y-0 left-0 z-10 flex items-center"
          >
            <motion.img
              src={bananaLeavesImg}
              alt=""
              initial={{ x: '-90%', opacity: 0, scale: 0.92 }}
              animate={
                animateEntrance
                  ? { x: '0%', opacity: 1, scale: 1 }
                  : { x: '-90%', opacity: 0, scale: 0.92 }
              }
              transition={{
                type: 'spring',
                stiffness: 135,
                damping: 14,
                mass: 0.95,
                delay: 1.5,
              }}
              className="h-[88dvh] max-h-[780px] w-auto object-contain object-left drop-shadow-[8px_0_16px_rgba(14,32,4,0.3)]"
            />
          </motion.div>

          {/* Hero Right Banana Leaves (Exits right on scroll) */}
          <motion.div
            style={{ x: heroRightLeafX, opacity: heroLeavesOpacity }}
            className="absolute inset-y-0 right-0 z-10 flex items-center"
          >
            <motion.img
              src={bananaLeavesImg}
              alt=""
              initial={{ x: '90%', opacity: 0, scale: 0.92 }}
              animate={
                animateEntrance
                  ? { x: '0%', opacity: 1, scale: 1 }
                  : { x: '90%', opacity: 0, scale: 0.92 }
              }
              transition={{
                type: 'spring',
                stiffness: 135,
                damping: 14,
                mass: 0.95,
                delay: 1.5,
              }}
              className="h-[88dvh] max-h-[780px] w-auto object-contain object-right -scale-x-100 drop-shadow-[8px_0_16px_rgba(14,32,4,0.3)]"
            />
          </motion.div>

          {/* Hero Couple Names */}
          <motion.div
            style={{ y: heroNamesY, opacity: heroNamesOpacity }}
            className="relative z-20 mt-3 sm:mt-4 px-12 flex flex-col items-center text-center"
          >
            <h1 className="font-pop text-[38px] sm:text-[44px] font-bold leading-tight text-[#0D4B12] [text-shadow:-1px_1px_0_#FFFFFF]">
              <BouncyLetters
                text="Deepthi"
                baseDelay={2.65}
                stepDelay={0.06}
                active={animateEntrance}
              />
            </h1>

            <div className="font-pop text-[20px] sm:text-[23px] font-bold text-[#0D4B12] tracking-wide my-0.5 [text-shadow:-1px_1px_0_#FFFFFF]">
              <BouncyLetters
                text="Weds"
                baseDelay={3.05}
                stepDelay={0.06}
                active={animateEntrance}
              />
            </div>

            <h2 className="font-pop text-[36px] sm:text-[42px] font-bold leading-tight text-[#0D4B12] [text-shadow:-1px_1px_0_#FFFFFF]">
              <BouncyLetters
                text="Yeshwanth"
                baseDelay={3.3}
                stepDelay={0.055}
                active={animateEntrance}
              />
            </h2>
          </motion.div>

          {/* Hero Couple Sketch Image (Zooms and fades out on scroll) */}
          <motion.div
            style={{
              scale: heroCoupleScale,
              opacity: heroCoupleOpacity,
              perspective: 1200,
              transformOrigin: 'center 65%',
            }}
            className="relative z-20 w-full flex flex-col items-center justify-end mt-auto pb-3 sm:pb-4 px-6"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.72,
                rotateX: 28,
                rotateY: -22,
                y: 65,
              }}
              animate={
                animateEntrance
                  ? {
                      opacity: 1,
                      scale: 1,
                      rotateX: 0,
                      rotateY: 0,
                      y: 0,
                    }
                  : {
                      opacity: 0,
                      scale: 0.72,
                      rotateX: 28,
                      rotateY: -22,
                      y: 65,
                    }
              }
              transition={{
                duration: 1.0,
                delay: 1.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: 'bottom center',
              }}
              className="w-[90%] max-w-[385px] flex justify-center"
            >
              <img
                src={coupleSketchImg}
                alt="Lakshmi and Yaswanth Couple Portrait"
                className="w-full max-h-[60dvh] object-contain drop-shadow-[0_18px_28px_rgba(14,30,4,0.45)]"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ================= MEET THE BRIDE STAGE ================= */}
        <PersonRevealStage
          roleTitle="Meet The Bride"
          personName="Deepthi"
          imageSrc={brideImg}
          imageAlt="Bride Lakshmi Shiva Deepthi"
          titleActive={brideTitleActive}
          transforms={brideTransforms}
        />

        {/* ================= MEET THE GROOM STAGE ================= */}
        <PersonRevealStage
          roleTitle="Meet The Groom"
          personName="Yeshwanth"
          imageSrc={groomImg}
          imageAlt="Groom Yeshwanth"
          titleActive={groomTitleActive}
          transforms={groomTransforms}
        />

        {/* Post-Load Scroll Down Prompt on Hero */}
        <AnimatePresence>
          {showScrollHint && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="pointer-events-none absolute bottom-5 sm:bottom-7 inset-x-0 z-30 flex justify-center"
            >
              <button
                type="button"
                onClick={() => void runStageTransition(1)}
                aria-label="Scroll down to Meet The Bride"
                className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D4B12]/75 hover:bg-[#0D4B12]/90 backdrop-blur-md border border-[#FFE8A3]/65 text-[#FFF5B8] shadow-[0_12px_30px_rgba(6,35,12,0.38),inset_0_1px_0_rgba(255,255,255,0.32)] transition-colors cursor-pointer"
              >
                <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase">
                  Scroll Down
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, 3.5, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center"
                >
                  <ChevronDown className="w-3.5 h-3.5 text-[#FFE082]" />
                </motion.span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
