import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';

interface OpeningScreenProps {
  onOpen: () => void;
}

export function OpeningScreen({ onOpen }: OpeningScreenProps) {
  const { greeting, subtitle, ctaLabel, photos } = STORY_CONTENT.opening;

  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#5B273A] px-6 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(125,59,83,0.9)_0%,rgba(91,39,58,0.5)_60%,transparent_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-md"
      >
        {/* Two mini Polaroid keepsakes */}
        <div className="mb-6 flex items-center justify-center gap-3 sm:gap-4">
          {photos.map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 12, rotate: idx === 0 ? -6 : 6 }}
              animate={{ opacity: 1, y: 0, rotate: idx === 0 ? -6 : 6 }}
              transition={{ duration: 0.8, delay: 0.15 + idx * 0.12 }}
              className="w-24 sm:w-28 rounded-sm border border-[#F7C6D4]/45 bg-[#7D3B53] p-1.5 pb-3 shadow-[0_12px_28px_rgba(38,12,22,0.4)]"
            >
              <img
                src={src}
                alt="Suvii"
                className="aspect-[4/5] w-full rounded-[2px] object-cover"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#F7C6D4]/50 bg-[#6D3147] text-xl shadow-[0_0_24px_rgba(255,249,251,0.22)]"
        >
          🤍
        </motion.div>

        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#FFF9FB]">
          {greeting}
        </h1>

        <p className="mt-3 text-base sm:text-lg font-light tracking-wide text-[#F2D8E0]">
          {subtitle}
        </p>

        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#F7C6D4] bg-[#F7C6D4] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#4A1D2D] shadow-[0_10px_30px_rgba(247,198,212,0.28)] transition-colors hover:bg-[#FAD7E1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C6D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#5B273A]"
        >
          <Sparkles className="h-4 w-4 text-[#4A1D2D]" />
          <span>{ctaLabel}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
