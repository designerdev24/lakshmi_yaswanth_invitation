import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, RotateCcw, Sparkles, Hand } from 'lucide-react';
import { buildGoogleCalendarUrl, COUPLE_DATA } from '../data/weddingData';
import { BrassLamp, HangingGarlands, SacredKalash } from './FestiveDecor';

interface Spark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export const ScratchDateCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);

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

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#B8841B');
    grad.addColorStop(0.25, '#FCE694');
    grad.addColorStop(0.5, '#D49E2A');
    grad.addColorStop(0.75, '#FFF0AE');
    grad.addColorStop(1, '#A66E12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 252, 228, 0.22)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.65, h);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(84, 48, 6, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = 'rgba(255, 250, 224, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(19, 19, w - 38, h - 38);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(66, 36, 4, 0.85)';
    ctx.font = '700 12px "Cinzel", Georgia, serif';
    ctx.fillText('WEDDING DATE REVEAL', w / 2, h / 2 - 42);

    ctx.font = '700 34px "Fredoka", sans-serif';
    ctx.fillStyle = 'rgba(54, 26, 3, 0.92)';
    ctx.fillText('L ❤️ Y', w / 2, h / 2 + 2);

    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(66, 36, 4, 0.9)';
    ctx.fillText('Scratch here to reveal our big day!', w / 2, h / 2 + 40);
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
      const pct = Math.min(100, Math.round((ratio / 0.42) * 100));
      setProgress(pct);
      if (ratio >= 0.42) {
        setIsRevealed(true);
        setProgress(100);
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
      const pct = Math.min(100, Math.round((ratio / 0.42) * 100));
      setProgress(pct);
      if (ratio >= 0.42) {
        setIsRevealed(true);
        setProgress(100);
      }
    }
  };

  const handleReset = () => {
    setIsRevealed(false);
    setHasStarted(false);
    setProgress(0);
    strokeCountRef.current = 0;
    requestAnimationFrame(() => {
      paintGoldFoil();
    });
  };

  const calendarUrl = buildGoogleCalendarUrl({
    title: 'Wedding Celebration — Lakshmi & Yaswanth',
    details:
      'Grand Reception on Dec 23 (6:00 PM) followed by Sacred Sumuhurtham on Dec 24 (3:16 AM) at Kapu Kalyana Mandapam, Kakinada.',
    location: `${COUPLE_DATA.muhurtham.venueName}, ${COUPLE_DATA.muhurtham.address}`,
    isoStart: '20261223T123000Z',
    isoEnd: '20261224T004600Z',
  });

  return (
    <section
      id="scratch-date"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-[linear-gradient(160deg,#FFAD0A_0%,#FF8200_55%,#E65100_100%)]"
    >
      {/* Sunburst Light Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-40 sunburst-rays opacity-50"
      />

      <HangingGarlands />

      {/* Decorative Brass Lamp & Kalash */}
      <div className="pointer-events-none hidden sm:block absolute bottom-4 left-8 z-10 scale-90">
        <BrassLamp />
      </div>
      <div className="pointer-events-none hidden sm:block absolute bottom-4 right-8 z-10 scale-95">
        <SacredKalash />
      </div>

      <div className="relative z-20 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="space-y-2 mb-9"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/50 text-white font-display text-[11px] tracking-[0.26em] uppercase shadow">
            <Sparkles className="w-3.5 h-3.5 text-[#FFF5B8]" />
            Scratch &amp; Celebrate
          </span>
          <h2 className="font-pop text-4xl sm:text-5xl md:text-6xl font-bold text-3d-gold">
            Reveal Our Wedding Date
          </h2>
          <p className="text-sm sm:text-base text-[#FFF8E1] max-w-md mx-auto font-medium drop-shadow-sm">
            Rub across the shimmering gold foil card below to uncover the auspicious celebration dates.
          </p>
        </motion.div>

        {/* Scratch Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateX: 8 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200 }}
        >
          <div
            ref={containerRef}
            className="relative mx-auto w-full max-w-lg min-h-[320px] sm:min-h-[340px] rounded-[32px] overflow-hidden border-4 border-[#FFF5C0]/80 shadow-[0_30px_70px_rgba(92,28,0,0.45)] select-none"
          >
            {/* Revealed Video-Style Stacked Date Lockup */}
            <div className="relative z-10 w-full h-full min-h-[320px] sm:min-h-[340px] px-6 py-8 sm:px-10 flex flex-col items-center justify-center text-center bg-[radial-gradient(circle_at_50%_30%,#FFFBF0_0%,#FDE8B4_100%)] text-[#4F1C03]">
              <div className="absolute inset-3 rounded-[24px] border border-[#D97706]/35 pointer-events-none" />

              <span className="font-script text-3xl sm:text-4xl text-[#C2410C]">
                Wedding On
              </span>

              {/* Iconic Stacked Date Block from Inspiration Video */}
              <div className="mt-2 flex items-center justify-center gap-2 sm:gap-3">
                <div className="flex flex-col items-center leading-none">
                  <span className="font-pop text-2xl sm:text-3xl font-bold tracking-[0.22em] text-[#0D6E6E]">
                    DEC
                  </span>
                  <span className="font-pop text-6xl sm:text-7xl font-bold text-[#D9480F] drop-shadow-[0_3px_0_#FCD34D]">
                    23
                  </span>
                </div>
                <span
                  style={{ writingMode: 'vertical-rl' }}
                  className="font-pop text-2xl sm:text-3xl font-bold tracking-widest text-[#0D6E6E] rotate-180 border-l-2 border-[#D97706]/40 pl-2"
                >
                  2026
                </span>
              </div>

              <div className="mt-3 px-4 py-1.5 rounded-full bg-[#D9480F]/10 border border-[#D9480F]/30 text-xs sm:text-sm font-bold text-[#9A2E07]">
                Grand Reception: 6:00 PM • Muhoortham: 3:16 AM (Dec 24 Dawn)
              </div>

              <p className="mt-2 text-xs sm:text-sm font-semibold text-[#0F5149]">
                Kapu Kalyana Mandapam, R.R. Nagar, Kakinada
              </p>

              <AnimatePresence>
                {isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12 }}
                    className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
                  >
                    <a
                      href={calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A6E62] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#07554B] transition-colors shadow-md"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#FFE082]" />
                      Add to Calendar
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#B45309]/40 text-[#9A3412] text-xs font-bold tracking-wider uppercase hover:bg-[#F59E0B]/20 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Scratch Again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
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
                className="pointer-events-none absolute bottom-5 right-7 z-30 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4F1C03]/85 text-[#FFF8E1] text-xs font-semibold shadow-lg"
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

        <div className="mt-5 flex items-center justify-center gap-4 text-xs text-[#FFF8E1] font-semibold">
          {!isRevealed ? (
            <>
              <span>Revealed: {progress}%</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => {
                  setIsRevealed(true);
                  setProgress(100);
                }}
                className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
              >
                Tap to reveal instantly
              </button>
            </>
          ) : (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#FFF5B8]" />
              Save the date — we can&apos;t wait to celebrate with you!
            </motion.span>
          )}
        </div>
      </div>
    </section>
  );
};
