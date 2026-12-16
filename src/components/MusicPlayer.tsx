import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import audioFile from '../../assets/audio.mp3';

interface MusicPlayerProps {
  autoPlay?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlay = true }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio(audioFile);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (autoPlay && audioRef.current && !hasInteracted) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {
          // Browser blocked autoplay until explicit click
        });
    }
  }, [autoPlay, hasInteracted]);

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {});
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 select-none">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.3 }}
        className="relative flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-[#062E2A]/85 backdrop-blur-xl border border-[#FFE082]/60 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#F3D98B] via-[#D4AF37] to-[#9A7221] text-[#1C120B] flex items-center justify-center cursor-pointer overflow-hidden shadow-md"
        >
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-white/40 pointer-events-none"
          />
          <span className="relative z-10">
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </span>
        </motion.button>

        <button
          type="button"
          onClick={togglePlay}
          className="text-left cursor-pointer pr-1"
        >
          <div className="text-[10px] font-display tracking-[0.2em] uppercase text-[#F3D98B]">
            {isPlaying ? 'Playing' : 'Music'}
          </div>
          <div className="flex items-end gap-0.5 h-3 mt-0.5">
            {[0, 1, 2, 3].map((bar) => (
              <motion.span
                key={bar}
                animate={
                  isPlaying
                    ? { height: ['4px', '12px', '5px', '10px', '4px'] }
                    : { height: '4px' }
                }
                transition={
                  isPlaying
                    ? {
                        duration: 1.1,
                        repeat: Infinity,
                        delay: bar * 0.18,
                        ease: 'easeInOut',
                      }
                    : undefined
                }
                className="w-1 rounded-full bg-[#D4AF37]"
              />
            ))}
          </div>
        </button>
      </motion.div>
    </div>
  );
};
