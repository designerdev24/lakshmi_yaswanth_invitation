import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import thoranamImg from '../../assets/Thoranam.png';
import hangingFlowersImg from '../../assets/Hanging_flowers.png';
import bananaLeavesImg from '../../assets/Banana leaves.png';
import coupleSketchImg from '../../assets/Couple Sketch.png';

interface HeroSectionProps {
  animateEntrance?: boolean;
}

const BouncyLetters: React.FC<{
  text: string;
  baseDelay: number;
  stepDelay?: number;
  className?: string;
  active: boolean;
}> = ({ text, baseDelay, stepDelay = 0.055, className = '', active }) => {
  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`}>
      {Array.from(text).map((char, idx) => (
        <motion.span
          key={`${text}-${idx}`}
          initial={{ opacity: 0, y: 26, scale: 0.35, rotate: -12 }}
          animate={
            active
              ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
              : { opacity: 0, y: 26, scale: 0.35, rotate: -12 }
          }
          transition={{
            type: 'spring',
            stiffness: 420,
            damping: 13,
            mass: 0.8,
            delay: baseDelay + idx * stepDelay,
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  animateEntrance = true,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax depth on scroll after entrance
  const coupleParallaxY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const leavesParallaxY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      ref={sectionRef}
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #FBDD33 0%, #F1CC17 26%, #4E8120 62%, #466D13 100%)',
      }}
      className="relative min-h-[100dvh] w-full flex justify-center overflow-hidden select-none"
    >
      {/* 1. Background Gradient Bloom Reveal */}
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
            'radial-gradient(circle at 50% 35%, #FBDD33 0%, #F1CC17 26%, #4E8120 62%, #466D13 100%)',
        }}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Centered Portrait Composition Stage (Full-bleed on Mobile, Crisp Framed Proportions on Desktop) */}
      <div className="relative z-10 w-full max-w-[460px] min-h-[100dvh] flex flex-col items-center justify-between overflow-hidden">
        {/* 2. Top Thoranam (Appears after background) */}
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
          className="relative z-30 w-full pointer-events-none"
        >
          <img
            src={thoranamImg}
            alt="Festive Mango Leaf Thoranam"
            className="block w-full h-auto drop-shadow-[0_10px_18px_rgba(20,40,6,0.35)]"
          />
        </motion.div>

        {/* 3. Hanging Flowers (Held-and-Released Elastic Bounce + Pendulum Settle) */}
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
          className="pointer-events-none absolute top-[14px] sm:top-[18px] left-[2.5%] z-20 w-[7.5%] max-w-[36px]"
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
          className="pointer-events-none absolute top-[14px] sm:top-[18px] right-[2.5%] z-20 w-[7.5%] max-w-[36px]"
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

        {/* 4. Side Banana Leaves (Both sides slide in smoothly together with gentle bounce) */}
        <motion.div
          style={{ y: leavesParallaxY }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center"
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

        <motion.div
          style={{ y: leavesParallaxY }}
          className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center"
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

        {/* 6. Bouncy Letter-by-Letter Couple Names (Positioned in upper sunlit center) */}
        <motion.div
          style={{ y: textParallaxY }}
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

        {/* 5. Couple Sketch Image (3D Camera Angle Sweep-In) */}
        <motion.div
          style={{ y: coupleParallaxY, perspective: 1200 }}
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
              alt="Lakshmi and Yeshwanth Couple Portrait"
              className="w-full max-h-[60dvh] object-contain drop-shadow-[0_18px_28px_rgba(14,30,4,0.45)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
