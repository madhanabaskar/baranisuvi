import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';

interface FinalScreenProps {
  onReplay: () => void;
}

export function FinalScreen({ onReplay }: FinalScreenProps) {
  const { title, subtitle, signatureLine1, signatureLine2, replayLabel } =
    STORY_CONTENT.finalScreen;

  return (
    <section
      id="finale"
      className="relative flex min-h-[76vh] flex-col items-center justify-center overflow-hidden bg-[#6D3147] px-6 py-16 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(125,59,83,0.9)_0%,transparent_70%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-xl"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-5 text-4xl drop-shadow-[0_0_16px_rgba(255,249,251,0.55)]"
        >
          🤍
        </motion.div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-[#FFF9FB]">
          {title}
        </h2>

        <p className="mt-4 font-serif text-xl sm:text-2xl italic text-[#F2D8E0]">{subtitle}</p>

        <div className="mt-7 font-hand text-3xl leading-snug text-[#F7C6D4]">
          <p>{signatureLine1}</p>
          <p>{signatureLine2}</p>
        </div>

        <button
          type="button"
          onClick={onReplay}
          className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-[#F7C6D4]/60 bg-[#5B273A] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FFF9FB] transition hover:border-[#F7C6D4] hover:bg-[#7D3B53] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C6D4]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#F7C6D4]" />
          <span>{replayLabel}</span>
        </button>
      </motion.div>
    </section>
  );
}
