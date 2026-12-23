import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter07ThingsYouLove() {
  const { number, label, title, paragraphs, storyCards } = STORY_CONTENT.chapter07;

  return (
    <SectionShell id="chapter-07" eyebrow={number} label={label} title={title} variant="blush">
      <div className="mb-8 grid gap-5 sm:grid-cols-3">
        {storyCards.map((card, idx) => (
          <motion.div
            key={card.tag}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-3xl border border-[#F7C6D4]/30 bg-[#7D3B53] p-4 shadow-[0_12px_28px_rgba(38,12,22,0.28)]"
          >
            <div>
              <div className="mb-3.5 flex gap-1.5">
                <span className="h-1 flex-1 rounded-full bg-[#F7C6D4]" />
                <span className="h-1 flex-1 rounded-full bg-[#F7C6D4]/30" />
              </div>

              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F7C6D4]/50 bg-[#5B273A] text-xs">
                    🤍
                  </span>
                  <span className="text-xs font-medium text-[#FFF9FB]">{card.handle}</span>
                </div>
                <span className="rounded-full bg-[#5B273A] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#F7C6D4]">
                  {card.tag}
                </span>
              </div>

              <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl bg-[#5B273A]/75 p-4 text-center">
                <p className="font-serif text-xl font-medium text-[#FFF9FB]">{card.caption}</p>
              </div>
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#F7C6D4]/20 pt-3 text-xs text-[#F2D8E0]">
              <span>{card.note}</span>
              <Heart className="h-3.5 w-3.5 shrink-0 text-[#F7C6D4]" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mx-auto max-w-2xl space-y-4 text-center text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95">
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    </SectionShell>
  );
}
