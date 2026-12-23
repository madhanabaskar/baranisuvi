import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FloatingParticle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotate: number;
  maxOpacity: number;
  kind: 'heart' | 'sparkle';
}

interface FloatingHeartsAndSparklesProps {
  density?: 'subtle' | 'rich';
}

export function FloatingHeartsAndSparkles({ density = 'rich' }: FloatingHeartsAndSparklesProps) {
  const prefersReduced = useReducedMotion();

  const particles = useMemo<FloatingParticle[]>(() => {
    const count = density === 'rich' ? 28 : 16;
    return Array.from({ length: count }, (_, i) => {
      const isSparkle = i % 5 === 0;
      return {
        id: i,
        left: `${((i * 13 + 5) % 94) + 3}%`,
        size: isSparkle ? 7 : 14 + (i % 4) * 4,
        duration: 9 + (i % 6) * 2.2,
        delay: (i % 7) * 1.1,
        drift: i % 2 === 0 ? 24 + (i % 3) * 8 : -(24 + (i % 3) * 8),
        rotate: i % 2 === 0 ? 14 : -14,
        maxOpacity: isSparkle ? 0.65 : 0.72 + (i % 3) * 0.08,
        kind: isSparkle ? 'sparkle' : 'heart',
      };
    });
  }, [density]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '108vh', x: 0, opacity: 0, scale: 0.75, rotate: 0 }}
          animate={{
            y: '-14vh',
            x: [0, p.drift, -p.drift * 0.5, 0],
            opacity: [0, p.maxOpacity, p.maxOpacity, 0],
            scale: [0.8, 1.05, 0.95, 0.85],
            rotate: [0, p.rotate, -p.rotate * 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: p.left }}
          className="absolute bottom-0 select-none will-change-transform"
        >
          {p.kind === 'heart' ? (
            <span
              style={{ fontSize: `${p.size}px` }}
              className="block drop-shadow-[0_0_12px_rgba(255,249,251,0.65)]"
            >
              🤍
            </span>
          ) : (
            <span
              style={{ width: p.size, height: p.size }}
              className="block rotate-45 rounded-[1px] bg-[#F7C6D4]/75 shadow-[0_0_10px_rgba(247,198,212,0.65)]"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
