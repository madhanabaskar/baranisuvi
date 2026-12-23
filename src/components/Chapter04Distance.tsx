import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter04Distance() {
  const { number, label, title, paragraphs, fromCity, toCity, durationLabel } =
    STORY_CONTENT.chapter04;

  return (
    <SectionShell id="chapter-04" eyebrow={number} label={label} title={title} variant="ivory">
      <div className="mb-8 rounded-2xl border border-[#F7C6D4]/30 bg-[#6D3147] p-5 sm:p-7">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5B273A] text-[#F7C6D4]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#F2D8E0]">Barani</p>
              <p className="font-serif text-xl font-medium text-[#FFF9FB]">{fromCity}</p>
            </div>
          </div>

          <div className="relative flex w-full max-w-xs flex-1 items-center justify-center">
            <div className="h-px w-full border-t border-dashed border-[#F7C6D4]/60" />
            <motion.span
              animate={{ x: [-40, 40, -40] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute rounded-full bg-[#7D3B53] px-2.5 py-1 text-xs shadow-sm"
            >
              🤍
            </motion.span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.18em] text-[#F2D8E0]">Suvii</p>
              <p className="font-serif text-xl font-medium text-[#FFF9FB]">{toCity}</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5B273A] text-[#F7C6D4]">
              <MapPin className="h-4 w-4" />
            </span>
          </div>
        </div>

        <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#F7C6D4]">
          {durationLabel}
        </p>
      </div>

      <div className="mx-auto max-w-2xl space-y-4 text-center text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95">
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    </SectionShell>
  );
}
