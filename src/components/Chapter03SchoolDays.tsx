import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter03SchoolDays() {
  const { number, label, title, paragraphs, timelineCards } = STORY_CONTENT.chapter03;

  return (
    <SectionShell id="chapter-03" eyebrow={number} label={label} title={title} variant="blush">
      <div className="relative overflow-hidden rounded-2xl border border-[#F7C6D4]/30 bg-[#7D3B53] p-6 sm:p-8 shadow-[0_14px_34px_rgba(38,12,22,0.28)]">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-6 sm:left-10 w-px bg-[#F7C6D4]/35"
        />

        <div className="notebook-lines pl-5 sm:pl-9">
          <div className="mb-3.5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F7C6D4]">
            <BookOpen className="h-4 w-4" />
            <span>School Notebook • Namma Days</span>
          </div>

          <div className="space-y-4 text-base sm:text-lg text-[#FFF9FB]/95">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="leading-[30px]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {timelineCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="rounded-xl border border-[#F7C6D4]/25 bg-[#7D3B53] p-5 shadow-xs"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F7C6D4]">
              0{index + 1}
            </span>
            <h3 className="mt-1.5 font-serif text-xl font-medium text-[#FFF9FB]">{card.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F2D8E0]">{card.note}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
