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
      <div className="relative flex items-center justify-center">
        {isPlaying && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-[#FFE082]/75 animate-pulse-ring"
          />
        )}

        <motion.button
          type="button"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.3 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          style={{
            backdropFilter: 'blur(18px) saturate(1.45)',
            WebkitBackdropFilter: 'blur(18px) saturate(1.45)',
          }}
          className={`group relative w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center cursor-pointer overflow-hidden border-[1.5px] border-[#FFE8A3]/70 bg-[linear-gradient(145deg,rgba(255,248,220,0.28)_0%,rgba(14,122,101,0.34)_52%,rgba(6,53,41,0.48)_100%)] text-[#FFF5B8] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE8A3] ${
            isPlaying
              ? 'shadow-[0_14px_34px_rgba(0,0,0,0.34),0_0_24px_rgba(255,209,92,0.35),inset_0_1px_1px_rgba(255,255,255,0.55)]'
              : 'shadow-[0_12px_30px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.5)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.35),0_0_20px_rgba(255,224,130,0.28),inset_0_1px_1px_rgba(255,255,255,0.6)]'
          }`}
        >
          {/* Specular glass dome sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1.5 top-1 h-1/2 rounded-full bg-gradient-to-b from-white/35 via-white/10 to-transparent"
          />

          <span className="relative z-10 flex items-center justify-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
