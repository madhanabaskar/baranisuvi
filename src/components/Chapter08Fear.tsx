import { ShieldCheck } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter08Fear() {
  const { number, label, title, paragraphs } = STORY_CONTENT.chapter08;

  return (
    <SectionShell id="chapter-08" eyebrow={number} label={label} title={title} variant="ivory">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#F7C6D4]/30 bg-[#6D3147] p-6 sm:p-9 shadow-[0_12px_30px_rgba(38,12,22,0.25)]">
        <div className="mb-5 flex justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7C6D4]/40 bg-[#5B273A] text-[#F7C6D4]">
            <ShieldCheck className="h-5 w-5" />
          </span>
        </div>

        <div className="space-y-4 text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
