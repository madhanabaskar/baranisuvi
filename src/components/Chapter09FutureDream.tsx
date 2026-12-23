import { motion } from 'framer-motion';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter09FutureDream() {
  const { number, label, title, paragraphs } = STORY_CONTENT.chapter09;

  return (
    <SectionShell id="chapter-09" eyebrow={number} label={label} title={title} variant="blush">
      <div className="mx-auto mb-8 max-w-xl rounded-2xl border border-[#F7C6D4]/35 bg-[#7D3B53] p-6 sm:p-7 text-center shadow-[0_12px_30px_rgba(38,12,22,0.28)]">
        <div aria-hidden="true" className="mx-auto mb-4 flex justify-center">
          <svg
            width="80"
            height="44"
            viewBox="0 0 84 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="31" cy="24" r="16" stroke="#F7C6D4" strokeWidth="1.75" />
            <circle cx="53" cy="24" r="16" stroke="#F7C6D4" strokeWidth="1.75" />
            <circle cx="42" cy="11" r="2.2" fill="#FFF9FB" />
          </svg>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2D8E0]">Today</p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFF9FB]">2026</p>
          </div>

          <div className="relative mx-2 flex-1">
            <div className="h-[2px] w-full rounded-full bg-[#F7C6D4]/25" />
            <motion.div
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 h-[2px] rounded-full bg-[#F7C6D4]"
            />
            <span className="mt-2 block text-[11px] uppercase tracking-[0.2em] text-[#F7C6D4]">
              6 Years • Our Shared Dream 🤍
            </span>
          </div>

          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2D8E0]">Together</p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F7C6D4]">2032</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl space-y-4 text-center text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95">
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    </SectionShell>
  );
}
