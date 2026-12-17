import React from 'react';
import { motion } from 'motion/react';

interface BouncyLettersProps {
  text: string;
  baseDelay?: number;
  stepDelay?: number;
  className?: string;
  active?: boolean;
  /** When true, triggers once when scrolled into view instead of using `active`. */
  viewportTrigger?: boolean;
}

export const BouncyLetters: React.FC<BouncyLettersProps> = ({
  text,
  baseDelay = 0,
  stepDelay = 0.055,
  className = '',
  active = true,
  viewportTrigger = false,
}) => {
  const words = text.split(' ');
  let runningCharIdx = 0;

  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.26em] ${className}`}>
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        return (
          <span key={`word-${wordIdx}-${word}`} className="inline-flex whitespace-nowrap">
            {chars.map((char, charIdx) => {
              const globalIdx = runningCharIdx++;
              const transition = {
                type: 'spring' as const,
                stiffness: 420,
                damping: 13,
                mass: 0.8,
                delay: baseDelay + globalIdx * stepDelay,
              };

              if (viewportTrigger) {
                return (
                  <motion.span
                    key={`${wordIdx}-${charIdx}`}
                    initial={{ opacity: 0, y: 26, scale: 0.35, rotate: -12 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={transition}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                );
              }

              return (
                <motion.span
                  key={`${wordIdx}-${charIdx}`}
                  initial={{ opacity: 0, y: 26, scale: 0.35, rotate: -12 }}
                  animate={
                    active
                      ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                      : { opacity: 0, y: 26, scale: 0.35, rotate: -12 }
                  }
                  transition={transition}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
};
