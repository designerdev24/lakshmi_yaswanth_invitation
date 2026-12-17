import React, { useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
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

export const HeroSection: React.FC<HeroSectionProps> = ({
  animateEntrance = true,
}) => {
  const trackRef = useRef<HTMLElement | null>(null);
  const [brideTitleActive, setBrideTitleActive] = useState(false);
  const [groomTitleActive, setGroomTitleActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (latest >= 0.24 && latest <= 0.66) {
      if (!brideTitleActive) setBrideTitleActive(true);
    } else if (latest < 0.16 || latest > 0.72) {
      if (brideTitleActive) setBrideTitleActive(false);
    }

    if (latest >= 0.69) {
      if (!groomTitleActive) setGroomTitleActive(true);
    } else if (latest < 0.61) {
      if (groomTitleActive) setGroomTitleActive(false);
    }
  });

  // 1. Hero hold (0.00 -> 0.11) -> exit (0.11 -> 0.25)
  const heroThoranamY = useTransform(smoothProgress, [0.11, 0.24], ['0%', '-125%']);
  const heroThoranamOpacity = useTransform(smoothProgress, [0.16, 0.25], [1, 0]);
  const heroLeftLeafX = useTransform(smoothProgress, [0.11, 0.24], ['0%', '-115%']);
  const heroRightLeafX = useTransform(smoothProgress, [0.11, 0.24], ['0%', '115%']);
  const heroLeavesOpacity = useTransform(smoothProgress, [0.15, 0.24], [1, 0]);
  const heroNamesY = useTransform(smoothProgress, [0.11, 0.22], [0, -28]);
  const heroNamesOpacity = useTransform(smoothProgress, [0.11, 0.21], [1, 0]);
  const heroCoupleScale = useTransform(smoothProgress, [0.11, 0.25], [1, 1.38]);
  const heroCoupleOpacity = useTransform(smoothProgress, [0.13, 0.25], [1, 0]);

  // 2. Meet The Bride: title alone (0.24 -> 0.34), reveal (0.34 -> 0.46), hold (0.46 -> 0.58), exit (0.58 -> 0.70)
  const brideTransforms: RevealStageTransforms = {
    thoranamY: useTransform(smoothProgress, [0.34, 0.45, 0.58, 0.69], ['-115%', '0%', '0%', '-125%']),
    thoranamOpacity: useTransform(smoothProgress, [0.34, 0.41, 0.62, 0.69], [0, 1, 1, 0]),
    leftLeafX: useTransform(smoothProgress, [0.35, 0.46, 0.58, 0.69], ['-105%', '0%', '0%', '-115%']),
    rightLeafX: useTransform(smoothProgress, [0.35, 0.46, 0.58, 0.69], ['105%', '0%', '0%', '115%']),
    leavesOpacity: useTransform(smoothProgress, [0.35, 0.42, 0.62, 0.69], [0, 1, 1, 0]),
    titleOpacity: useTransform(smoothProgress, [0.23, 0.27, 0.58, 0.67], [0, 1, 1, 0]),
    titleY: useTransform(smoothProgress, [0.34, 0.45, 0.58, 0.67], [84, 0, 0, -28]),
    titleScale: useTransform(smoothProgress, [0.34, 0.45], [1.14, 0.90]),
    imageScale: useTransform(smoothProgress, [0.36, 0.47, 0.58, 0.70], [1.42, 1, 1, 1.38]),
    imageY: useTransform(smoothProgress, [0.36, 0.47], [28, 0]),
    imageOpacity: useTransform(smoothProgress, [0.36, 0.43, 0.61, 0.70], [0, 1, 1, 0]),
  };

  // 3. Meet The Groom: title alone (0.69 -> 0.78), reveal (0.78 -> 0.89), hold (0.89 -> 1.00)
  const groomTransforms: RevealStageTransforms = {
    thoranamY: useTransform(smoothProgress, [0.78, 0.88], ['-115%', '0%']),
    thoranamOpacity: useTransform(smoothProgress, [0.78, 0.84], [0, 1]),
    leftLeafX: useTransform(smoothProgress, [0.79, 0.89], ['-105%', '0%']),
    rightLeafX: useTransform(smoothProgress, [0.79, 0.89], ['105%', '0%']),
    leavesOpacity: useTransform(smoothProgress, [0.79, 0.85], [0, 1]),
    titleOpacity: useTransform(smoothProgress, [0.68, 0.72], [0, 1]),
    titleY: useTransform(smoothProgress, [0.78, 0.88], [84, 0]),
    titleScale: useTransform(smoothProgress, [0.78, 0.88], [1.14, 0.90]),
    imageScale: useTransform(smoothProgress, [0.80, 0.90], [1.42, 1]),
    imageY: useTransform(smoothProgress, [0.80, 0.90], [28, 0]),
    imageOpacity: useTransform(smoothProgress, [0.80, 0.86], [0, 1]),
  };

  return (
    <section
      ref={trackRef}
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #FBDD33 0%, #F1CC17 26%, #4E8120 62%, #466D13 100%)',
      }}
      className="relative w-full h-[600dvh] select-none"
    >
      <div className="sticky top-0 h-[100dvh] w-full flex justify-center overflow-hidden">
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
                  text="Kishore"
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
            personName="Kishore"
            imageSrc={groomImg}
            imageAlt="Groom Yaswanth Sai Kishore"
            titleActive={groomTitleActive}
            transforms={groomTransforms}
          />
        </div>
      </div>
    </section>
  );
};
