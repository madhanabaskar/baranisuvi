import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { MemoryFrame } from './MemoryFrame';

export function HeroSection() {
  const { eyebrow, title, subtitle, supporting, coreQuote, portraitSrc, portraitCaption, scrollHint } =
    STORY_CONTENT.hero;

  return (
    <section
      id="hero"
      className="relative flex min-h-[86vh] flex-col items-center justify-center overflow-hidden bg-[#5B273A] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#874059]/65 blur-3xl"
      />

      <div className="relative z-20 mx-auto grid max-w-5xl items-center gap-9 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:col-span-7 md:text-left"
        >
          <span className="inline-block rounded-full border border-[#F7C6D4]/45 bg-[#6D3147] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F7C6D4]">
            {eyebrow}
          </span>

          <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] text-[#FFF9FB]">
            {title}
          </h1>

          <p className="mt-4 font-serif text-xl sm:text-2xl italic text-[#F2D8E0]">
            {subtitle}
          </p>

          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#FFF9FB]/90">
            {supporting}
          </p>

          <blockquote className="mt-6 rounded-xl border border-[#F7C6D4]/30 bg-[#6D3147]/90 p-5 text-left shadow-sm">
            <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-[#FFF9FB]">
              “{coreQuote}”
            </p>
          </blockquote>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[300px] md:col-span-5"
        >
          <MemoryFrame
            src={portraitSrc}
            caption={portraitCaption}
            dateLabel="December 26"
            aspect="portrait"
            placeholderHint="Add Suvii's photo in public/photos/"
            tilt="right"
          />
        </motion.div>
      </div>

      <motion.a
        href="#chapter-01"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="relative z-20 mt-9 flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#F7C6D4] transition-opacity hover:opacity-80"
      >
        <span>{scrollHint}</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
