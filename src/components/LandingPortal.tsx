import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FlowerShower } from './FlowerShower';
import ubgImg from '../../assets/UBG.png';
import bbgImg from '../../assets/BBG.png';

interface LandingPortalProps {
  onStartOpen: () => void;
  onCompleteOpen: () => void;
}

export const LandingPortal: React.FC<LandingPortalProps> = ({
  onStartOpen,
  onCompleteOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartOpen();

    // Allow UBG envelope flap to open + UBG/BBG to slowly fade into Hero
    window.setTimeout(() => {
      onCompleteOpen();
    }, 1550);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={
        isOpening
          ? { duration: 1.05, delay: 0.5, ease: 'easeInOut' }
          : { duration: 0.3 }
      }
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Subtle Blurred Ambient Backdrop for Wide Desktop Screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden sm:block overflow-hidden bg-[#F3DFC1]"
      >
        <img
          src={bbgImg}
          alt=""
          className="w-full h-full object-cover scale-110 blur-2xl opacity-80"
        />
        <div className="absolute inset-0 bg-[#2C180B]/25" />
      </div>

      {/* Centered Portrait Envelope Frame (Full-Bleed on Mobile, Crisp Card on Desktop) */}
      <div
        style={{ perspective: 1400 }}
        className="relative w-full h-[100dvh] sm:max-w-[440px] sm:h-[94dvh] sm:max-h-[880px] sm:rounded-[32px] overflow-hidden shadow-[0_28px_80px_rgba(32,16,6,0.45)] sm:border sm:border-[#D4AF37]/45 bg-[#F8E7CD]"
      >
        {/* BBG: Parchment & Golden Temple Pavilion Base */}
        <motion.img
          src={bbgImg}
          alt="Wedding Invitation Backdrop"
          initial={{ opacity: 1, scale: 1 }}
          animate={
            isOpening
              ? { opacity: 0, scale: 1.04 }
              : { opacity: 1, scale: 1 }
          }
          transition={
            isOpening
              ? { duration: 1.05, delay: 0.45, ease: 'easeInOut' }
              : { duration: 0.4 }
          }
          className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
        />

        {/* UBG: Top Envelope Flap with Curtains, Ganesh, Title & "Open Invitation" Medallion */}
        <motion.button
          type="button"
          onClick={handleOpenEnvelope}
          aria-label="Open Grandhi's Wedding Invitation"
          initial={{ rotateX: 0, y: 0, opacity: 1 }}
          animate={
            isOpening
              ? {
                  rotateX: 108,
                  y: -24,
                  opacity: 0,
                }
              : { rotateX: 0, y: 0, opacity: 1 }
          }
          whileHover={!isOpening ? { y: -3 } : undefined}
          whileTap={!isOpening ? { scale: 0.99 } : undefined}
          transition={
            isOpening
              ? {
                  rotateX: { duration: 0.95, ease: [0.42, 0, 0.2, 1] },
                  y: { duration: 0.95, ease: 'easeOut' },
                  opacity: { duration: 0.65, delay: 0.55, ease: 'easeInOut' },
                }
              : { duration: 0.3 }
          }
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
          }}
          className="relative z-20 block w-full cursor-pointer focus:outline-none bg-transparent border-0 p-0"
        >
          <img
            src={ubgImg}
            alt="Grandhi's Wedding Invitation — Tap to Open"
            className="block w-full h-auto drop-shadow-[0_18px_28px_rgba(68,36,10,0.28)]"
          />

          {/* Subtle Pulsing Golden Highlight on the Open Invitation Medallion */}
          {!isOpening && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.28, 0.65, 0.28] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 w-[27%] aspect-square rounded-full border-2 border-[#FFF1B8] shadow-[0_0_24px_rgba(255,220,120,0.75)]"
            />
          )}
        </motion.button>

        {/* Falling Light Cream & Light Pink Petals */}
        <FlowerShower
          palette="cream-pink"
          count={24}
          className="absolute inset-0"
          zIndexClass="z-30"
        />
      </div>
    </motion.div>
  );
};
