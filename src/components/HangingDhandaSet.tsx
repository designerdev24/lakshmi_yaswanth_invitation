import React from 'react';
import { motion } from 'motion/react';
import whiteDhandaImg from '../../assets/White Dhanda.png';
import yellowDhandaImg from '../../assets/Yellow Dhanda.png';

interface HangingDhandaProps {
  src: string;
  positionClass: string;
  side: 'left' | 'right';
  delay?: number;
  swayDuration?: number;
}

const HangingDhanda: React.FC<HangingDhandaProps> = ({
  src,
  positionClass,
  side,
  delay = 0.15,
  swayDuration = 4.2,
}) => {
  const startRotate = side === 'left' ? 11 : -11;
  const rotateKeyframes =
    side === 'left'
      ? [11, -7.5, 4.5, -2.2, 0.9, 0]
      : [-11, 7.5, -4.5, 2.2, -0.9, 0];
  const swayKeyframes = side === 'left' ? [-1.4, 1.4, -1.4] : [1.4, -1.4, 1.4];

  return (
    <motion.div
      initial={{ y: -28, scaleY: 0.45, rotate: startRotate, opacity: 0 }}
      whileInView={{
        y: [-28, 10, -4, 3, 0],
        scaleY: [0.45, 1.14, 0.92, 1.04, 0.99, 1],
        rotate: rotateKeyframes,
        opacity: 1,
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        y: { duration: 1.15, delay, ease: [0.22, 1, 0.36, 1] },
        scaleY: { duration: 1.2, delay, ease: 'easeInOut' },
        rotate: { duration: 1.45, delay, ease: 'easeInOut' },
        opacity: { duration: 0.2, delay },
      }}
      style={{ transformOrigin: 'top center' }}
      className={`pointer-events-none absolute top-0 z-10 ${positionClass}`}
    >
      <motion.img
        src={src}
        alt=""
        animate={{ rotate: swayKeyframes }}
        transition={{
          duration: swayDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 1.4,
        }}
        style={{ transformOrigin: 'top center' }}
        className="w-full h-auto drop-shadow-[0_10px_16px_rgba(124,45,18,0.28)]"
      />
    </motion.div>
  );
};

/** Symmetric pairs of hanging Yellow & White Dhandas with Hero elastic reveal + sway. */
export const HangingDhandaSet: React.FC = () => (
  <>
    <HangingDhanda
      src={yellowDhandaImg}
      side="left"
      positionClass="left-[1.5%] sm:left-[4%] w-[8%] max-w-[34px] sm:max-w-[54px]"
      delay={0.12}
      swayDuration={4.2}
    />
    <HangingDhanda
      src={whiteDhandaImg}
      side="left"
      positionClass="left-[10%] sm:left-[10%] w-[7.5%] max-w-[32px] sm:max-w-[50px]"
      delay={0.26}
      swayDuration={4.5}
    />
    <HangingDhanda
      src={whiteDhandaImg}
      side="right"
      positionClass="right-[10%] sm:right-[10%] w-[7.5%] max-w-[32px] sm:max-w-[50px]"
      delay={0.26}
      swayDuration={4.4}
    />
    <HangingDhanda
      src={yellowDhandaImg}
      side="right"
      positionClass="right-[1.5%] sm:right-[4%] w-[8%] max-w-[34px] sm:max-w-[54px]"
      delay={0.12}
      swayDuration={4.1}
    />
  </>
);
