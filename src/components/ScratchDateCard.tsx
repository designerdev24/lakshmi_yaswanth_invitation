import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Hand } from 'lucide-react';
import { buildGoogleCalendarUrl, COUPLE_DATA } from '../data/weddingData';
import { BouncyLetters } from './BouncyLetters';
import { HangingDhandaSet } from './HangingDhandaSet';
import deepamLeavesImg from '../../assets/Deepam with Banana leaves.png';

interface CountdownTime {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const TARGET_MUHURTHAM_MS = new Date(COUPLE_DATA.muhurthamISO).getTime();

const getCountdown = (): CountdownTime => {
  const diff = Math.max(0, TARGET_MUHURTHAM_MS - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    days: pad(Math.floor(totalSeconds / 86400)),
    hours: pad(Math.floor((totalSeconds % 86400) / 3600)),
    minutes: pad(Math.floor((totalSeconds % 3600) / 60)),
    seconds: pad(totalSeconds % 60),
  };
};

interface Spark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface FlowerConfettiPiece {
  id: number;
  kind: 'blossom' | 'petal';
  color: string;
  centerColor: string;
  dx: number;
  dy: number;
  endY: number;
  rotate: number;
  size: number;
  delay: number;
  duration: number;
}

const FLOWER_PALETTE = [
  { color: '#FFFFFF', centerColor: '#F59E0B' }, // Jasmine white
  { color: '#FF2E63', centerColor: '#FFE082' }, // Vibrant rose pink
  { color: '#15803D', centerColor: '#DCFCE7' }, // Emerald leaf green
  { color: '#FFF59D', centerColor: '#B45309' }, // Bright cream marigold
  { color: '#E11D48', centerColor: '#FFF8DC' }, // Hibiscus crimson-pink
  { color: '#FF70A6', centerColor: '#FFF1B8' }, // Lotus pink
];

const createFlowerConfetti = (burstKey: number): FlowerConfettiPiece[] => {
  return Array.from({ length: 72 }).map((_, idx) => {
    const wave = idx < 42 ? 0 : 1;
    const spread = (idx % 42) / 42;
    const angle =
      -Math.PI / 2 +
      (spread - 0.5) * Math.PI * 1.75 +
      (Math.random() - 0.5) * 0.35;
    const distance = (wave === 0 ? 130 : 170) + Math.random() * 210;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - (wave === 0 ? 60 : 95);
    const palette = FLOWER_PALETTE[idx % FLOWER_PALETTE.length];
    const isBlossom = idx % 2 === 0;

    return {
      id: burstKey * 100 + idx,
      kind: isBlossom ? 'blossom' : 'petal',
      color: palette.color,
      centerColor: palette.centerColor,
      dx,
      dy,
      endY: dy + 220 + Math.random() * 180,
      rotate: (Math.random() - 0.5) * 720,
      size: isBlossom ? 24 + Math.random() * 16 : 18 + Math.random() * 12,
      delay: wave * 0.16 + Math.random() * 0.18,
      duration: 2.4 + Math.random() * 1.2,
    };
  });
};

interface DeepamSideProps {
  side: 'left' | 'right';
}

const DeepamSide: React.FC<DeepamSideProps> = ({ side }) => {
  const isLeft = side === 'left';
  return (
    <motion.div
      initial={{ x: isLeft ? -64 : 64, y: 36, opacity: 0, scale: 0.94 }}
      whileInView={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: 'spring',
        stiffness: 130,
        damping: 16,
        mass: 0.95,
        delay: 0.35,
      }}
      className={`pointer-events-none absolute bottom-0 ${
        isLeft ? 'left-0' : 'right-0'
      } z-10 flex items-end`}
    >
      <img
        src={deepamLeavesImg}
        alt=""
        className={`h-[38dvh] max-h-[310px] sm:h-[52dvh] sm:max-h-[480px] md:h-[58dvh] md:max-h-[540px] w-auto object-contain object-bottom ${
          isLeft ? '' : '-scale-x-100'
        } drop-shadow-[0_12px_24px_rgba(79,28,3,0.38)]`}
      />
    </motion.div>
  );
};

export const ScratchDateCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [burstKey, setBurstKey] = useState(0);
  const [countdown, setCountdown] = useState<CountdownTime>(getCountdown);

  useEffect(() => {
    if (!isRevealed) return;
    setCountdown(getCountdown());
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRevealed]);

  const flowerConfetti = useMemo(
    () => (burstKey > 0 ? createFlowerConfetti(burstKey) : []),
    [burstKey]
  );

  const triggerReveal = useCallback(() => {
    setIsRevealed((prev) => {
      if (!prev) {
        setBurstKey((k) => k + 1);
      }
      return true;
    });
  }, []);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;

    // Warm antique brass & temple gold foil matching the Deepam and marigold palette
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#C78A14');
    grad.addColorStop(0.24, '#FCE896');
    grad.addColorStop(0.5, '#E2A622');
    grad.addColorStop(0.76, '#FFF3BE');
    grad.addColorStop(1, '#B37209');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft radial highlight in center
    const glow = ctx.createRadialGradient(w / 2, h / 2, 12, w / 2, h / 2, w * 0.58);
    glow.addColorStop(0, 'rgba(255, 252, 232, 0.32)');
    glow.addColorStop(1, 'rgba(138, 72, 4, 0.14)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed foil shimmer lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 253, 236, 0.22)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 11) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.65, h);
      ctx.stroke();
    }
    ctx.restore();

    // Ornate double border frame
    ctx.strokeStyle = 'rgba(92, 44, 4, 0.38)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = 'rgba(255, 252, 232, 0.68)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(79, 28, 3, 0.88)';
    ctx.font = '700 11px "Cinzel", Georgia, serif';
    ctx.fillText('SAVE THE DATE', w / 2, h / 2 - 42);

    ctx.font = '700 34px "Fredoka", sans-serif';
    ctx.fillStyle = '#0D4B12';
    ctx.fillText('D ❤️ K', w / 2, h / 2 + 4);

    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(79, 28, 3, 0.92)';
    ctx.fillText('Scratch to reveal our wedding date', w / 2, h / 2 + 42);
  }, []);

  useEffect(() => {
    paintGoldFoil();
    const handleResize = () => {
      if (!isRevealed && !hasStarted) {
        paintGoldFoil();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintGoldFoil, isRevealed, hasStarted]);

  const spawnSparks = (x: number, y: number) => {
    const batch: Spark[] = Array.from({ length: 4 }).map((_, idx) => ({
      id: Date.now() + Math.random() + idx,
      x,
      y,
      vx: (Math.random() - 0.5) * 46,
      vy: (Math.random() - 0.7) * 46,
    }));
    setSparks((prev) => [...prev.slice(-18), ...batch]);
  };

  const measureScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 16) {
      total++;
      if (data[i] < 40) cleared++;
    }
    return total > 0 ? cleared / total : 0;
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || isRevealed) return;

    const rect = container.getBoundingClientRect();
    const dpr = canvas.width / rect.width;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 46;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(x - 0.1, y - 0.1);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = { x, y };
    if (!hasStarted) setHasStarted(true);

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 3 === 0) {
      spawnSparks(x, y);
    }

    if (strokeCountRef.current % 8 === 0) {
      const ratio = measureScratchedRatio();
      if (ratio >= 0.42) {
        triggerReveal();
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (!isRevealed && hasStarted) {
      const ratio = measureScratchedRatio();
      if (ratio >= 0.42) {
        triggerReveal();
      }
    }
  };

  const calendarUrl = buildGoogleCalendarUrl({
    title: 'Sumuhurtham — Lakshmi & Yaswanth Wedding',
    details: `${COUPLE_DATA.muhurtham.panchangam}. Muhoortham at ${COUPLE_DATA.muhurtham.timeHeadline} (${COUPLE_DATA.muhurtham.subNote}).`,
    location: `${COUPLE_DATA.muhurtham.venueName}, ${COUPLE_DATA.muhurtham.address}`,
    isoStart: COUPLE_DATA.muhurtham.isoStart,
    isoEnd: COUPLE_DATA.muhurtham.isoEnd,
  });

  return (
    <section
      id="scratch-date"
      style={{
        background:
          'linear-gradient(180deg, #FFCA05 0%, #FFB000 32%, #F58600 66%, #D65200 100%)',
      }}
      className="relative w-full h-[165dvh] select-none"
    >
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center px-4 sm:px-6 overflow-hidden">
        {/* Top Hanging Dhandas (matching Hero hanging reveal + sway) */}
        <HangingDhandaSet />

        {/* Bottom Brass Deepam with Banana Leaves */}
        <DeepamSide side="left" />
        <DeepamSide side="right" />

        <div className="relative z-20 max-w-2xl w-full mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="absolute bottom-full inset-x-0 mb-16 px-2 sm:px-24"
        >
          <h2 className="font-pop text-[42px] sm:text-[44px] md:text-[52px] font-bold leading-[1.08] text-white [text-shadow:0_2px_0_#C2410C,0_4px_0_#9A3412,0_8px_18px_rgba(92,24,0,0.38)]">
            <span className="flex justify-center whitespace-nowrap">
              <BouncyLetters
                text="Reveal Our"
                stepDelay={0.04}
                viewportTrigger
              />
            </span>
            <span className="flex justify-center whitespace-nowrap mt-1">
              <BouncyLetters
                text="Wedding Date"
                baseDelay={0.26}
                stepDelay={0.04}
                viewportTrigger
              />
            </span>
          </h2>
        </motion.div>

        {/* Scratch Card + Flower Confetti Blast */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateX: 8 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200 }}
          className="relative"
        >
          {/* Flower Confetti Burst on Date Reveal */}
          {flowerConfetti.length > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-visible"
            >
              {flowerConfetti.map((piece) => (
                <motion.div
                  key={piece.id}
                  initial={{ x: 0, y: 0, scale: 0.25, rotate: 0, opacity: 1 }}
                  animate={{
                    x: [0, piece.dx * 0.78, piece.dx * 0.96, piece.dx],
                    y: [0, piece.dy, piece.dy + 95, piece.endY],
                    scale: [0.25, 1.25, 1.05, 0.85],
                    rotate: piece.rotate,
                    opacity: [1, 1, 0.95, 0],
                  }}
                  transition={{
                    duration: piece.duration,
                    delay: piece.delay,
                    times: [0, 0.26, 0.72, 1],
                    ease: 'easeOut',
                  }}
                  className="absolute"
                >
                  {piece.kind === 'blossom' ? (
                    <svg
                      width={piece.size}
                      height={piece.size}
                      viewBox="0 0 24 24"
                      fill="none"
                      className="drop-shadow-[0_2px_4px_rgba(79,28,3,0.28)]"
                    >
                      <circle cx="12" cy="5.5" r="4.2" fill={piece.color} />
                      <circle cx="18.2" cy="10" r="4.2" fill={piece.color} />
                      <circle cx="15.8" cy="17.2" r="4.2" fill={piece.color} />
                      <circle cx="8.2" cy="17.2" r="4.2" fill={piece.color} />
                      <circle cx="5.8" cy="10" r="4.2" fill={piece.color} />
                      <circle cx="12" cy="12" r="3.4" fill={piece.centerColor} />
                    </svg>
                  ) : (
                    <svg
                      width={piece.size}
                      height={piece.size}
                      viewBox="0 0 20 20"
                      fill="none"
                      className="drop-shadow-[0_2px_3px_rgba(79,28,3,0.22)]"
                    >
                      <path
                        d="M10 1C14.5 5.2 16.5 10.5 10 19C3.5 10.5 5.5 5.2 10 1Z"
                        fill={piece.color}
                      />
                    </svg>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          <div
            ref={containerRef}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[420px] h-[245px] sm:h-[290px] rounded-[28px] sm:rounded-[30px] overflow-hidden border-[3px] border-[#FFE8A3] ring-1 ring-[#9A3412]/25 shadow-[0_28px_70px_rgba(92,28,0,0.45),0_0_32px_rgba(255,232,163,0.38)] select-none"
          >
            {/* Revealed Reference-Pattern Muhoortham Card */}
            <div className="relative z-10 w-full h-full px-5 py-5 sm:px-9 sm:py-7 flex flex-col items-center justify-center text-center bg-[radial-gradient(circle_at_50%_28%,#FFD93D_0%,#FFAE00_58%,#EA6A00_100%)] text-white">
              <div className="absolute inset-2.5 sm:inset-3 rounded-[20px] sm:rounded-[22px] border-[1.5px] border-[#FFF5C0]/55 pointer-events-none" />

              {/* Stacked NOV/DEC 23 2026 Pattern */}
              <div className="flex items-center justify-center gap-1 sm:gap-1.5">
                <div className="flex flex-col items-center leading-[0.88]">
                  <span className="font-pop text-[36px] sm:text-[48px] font-bold tracking-[0.06em] text-white [text-shadow:2px_2px_0_#0F6A1A,4px_4px_0_#0A4A11,0_8px_16px_rgba(10,74,17,0.32)]">
                    DEC
                  </span>
                  <span className="font-pop text-[66px] sm:text-[84px] font-bold tracking-tight text-white [text-shadow:2px_3px_0_#0F6A1A,4px_5px_0_#0A4A11,0_10px_18px_rgba(10,74,17,0.35)]">
                    23
                  </span>
                </div>
                <span
                  style={{ writingMode: 'vertical-rl' }}
                  className="font-pop text-[32px] sm:text-[40px] font-bold leading-none tracking-[0.04em] text-white rotate-180 [text-shadow:2px_-2px_0_#0F6A1A,4px_-4px_0_#0A4A11,0_8px_16px_rgba(10,74,17,0.32)]"
                >
                  2026
                </span>
              </div>

              {/* Only Muhoortham */}
              <div className="mt-2.5 sm:mt-4 flex flex-col items-center leading-snug">
                <span className="font-pop text-[21px] sm:text-[26px] font-bold text-white [text-shadow:0_2px_0_#0F6A1A,0_4px_12px_rgba(10,74,17,0.35)]">
                  Muhoortham
                </span>
                <span className="mt-0.5 font-pop text-[23px] sm:text-[28px] font-bold text-white tracking-wide [text-shadow:0_2px_0_#0F6A1A,0_4px_12px_rgba(10,74,17,0.35)]">
                  3:16 am
                </span>
              </div>
            </div>

            {/* Gold Foil Canvas */}
            <AnimatePresence>
              {!isRevealed && (
                <motion.canvas
                  ref={canvasRef}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{ touchAction: 'none' }}
                  className="absolute inset-0 z-20 w-full h-full cursor-crosshair"
                />
              )}
            </AnimatePresence>

            {/* Swipe Prompt */}
            {!hasStarted && !isRevealed && (
              <motion.div
                aria-hidden="true"
                animate={{ x: [-26, 26, -26], y: [-5, 5, -5] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-5 right-7 z-30 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0D4B12]/90 border border-[#FFE082]/50 text-[#FFF8E1] text-xs font-semibold shadow-lg"
              >
                <Hand className="w-3.5 h-3.5 text-[#FFE082]" />
                Swipe here
              </motion.div>
            )}

            {/* Gold Dust Sparks */}
            <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
              {sparks.map((s) => (
                <motion.span
                  key={s.id}
                  initial={{ x: s.x, y: s.y, scale: 1, opacity: 1 }}
                  animate={{ x: s.x + s.vx, y: s.y + s.vy, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute w-2 h-2 rounded-full bg-[#FFF7C2] shadow-[0_0_8px_#FFE082]"
                />
              ))}
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="absolute top-full inset-x-0 mt-4 sm:mt-5 flex flex-col items-center gap-3 px-4"
            >
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[linear-gradient(135deg,#11631A_0%,#0D4B12_100%)] text-[#FFF8DC] border border-[#FFE082]/70 text-xs font-bold tracking-wider uppercase hover:brightness-110 transition-all shadow-[0_12px_28px_rgba(13,75,18,0.35)]"
              >
                <Calendar className="w-3.5 h-3.5 text-[#FFE082]" />
                Add to Calendar
              </a>

              {/* Live Countdown Timer */}
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 w-full max-w-[235px] sm:max-w-[300px]">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hrs', value: countdown.hours },
                  { label: 'Min', value: countdown.minutes },
                  { label: 'Sec', value: countdown.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl sm:rounded-2xl bg-[#0D4B12]/80 backdrop-blur-md border border-[#FFE082]/60 py-1.5 sm:py-2 px-1 shadow-[0_10px_24px_rgba(6,46,20,0.32)]"
                  >
                    <div className="font-pop text-base sm:text-xl font-bold leading-none text-[#FFF5B8] tabular-nums">
                      {item.value}
                    </div>
                    <div className="mt-1 font-display text-[8px] sm:text-[10px] tracking-[0.14em] uppercase text-[#FFE082]/90">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
};
