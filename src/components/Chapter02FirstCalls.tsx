import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter02FirstCalls() {
  const { number, label, title, paragraphs, chatMoments } = STORY_CONTENT.chapter02;

  return (
    <SectionShell id="chapter-02" eyebrow={number} label={label} title={title} variant="ivory">
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="rounded-3xl border border-[#F7C6D4]/30 bg-[#6D3147] p-5 shadow-[0_12px_30px_rgba(38,12,22,0.28)]">
            <div className="mb-4 flex items-center justify-between border-b border-[#F7C6D4]/20 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5B273A] text-[#F7C6D4]">
                  <PhoneCall className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#FFF9FB]">First Calls</p>
                  <p className="text-[11px] text-[#F2D8E0]">Nostalgic Memories</p>
                </div>
              </div>
              <span className="text-sm">🤍</span>
            </div>

            <div className="space-y-2.5">
              {chatMoments.map((msg, index) => {
                const isBarani = msg.sender === 'barani';
                const isSystem = msg.sender === 'system';

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className={`flex flex-col ${
                      isSystem ? 'items-center' : isBarani ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-xs ${
                        isSystem
                          ? 'border border-[#F7C6D4]/40 bg-[#5B273A] text-xs font-medium text-[#F7C6D4]'
                          : isBarani
                            ? 'rounded-br-xs bg-[#F7C6D4] font-medium text-[#4A1D2D]'
                            : 'rounded-bl-xs border border-[#F7C6D4]/25 bg-[#7D3B53] text-[#FFF9FB]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 px-1 text-[10px] tracking-wider text-[#F2D8E0]/75">
                      {msg.time}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-4 text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95 md:col-span-7">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
