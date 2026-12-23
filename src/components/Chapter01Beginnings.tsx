import { Sparkles } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';
import { MemoryFrame } from './MemoryFrame';

export function Chapter01Beginnings() {
  const { number, year, label, title, paragraphs, memoryTag, photoSrc, photoCaption } =
    STORY_CONTENT.chapter01;

  return (
    <SectionShell id="chapter-01" eyebrow={number} label={label} title={title} variant="blush">
      <div aria-hidden="true" className="mb-6 flex justify-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-[#A4C3B2]/45 bg-[#3A5A40]/45 px-4 py-1.5 text-xs font-medium tracking-wider text-[#D8EDE0]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#A4C3B2]" />
          <span>{year}</span>
          <span className="text-[#D8EDE0]/50">•</span>
          <span>{memoryTag}</span>
        </div>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-7">
          <div className="rounded-2xl border border-[#F7C6D4]/30 bg-[#7D3B53] p-6 sm:p-8 shadow-[0_12px_30px_rgba(38,12,22,0.28)]">
            <div className="mb-3.5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F7C6D4]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Timeline • {year}</span>
            </div>
            <div className="space-y-4 text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[280px] md:col-span-5">
          <MemoryFrame
            src={photoSrc}
            caption={photoCaption}
            dateLabel="2022 • First Chapter"
            aspect="portrait"
            placeholderHint="Optional photo: public/photos/thiruvizha.jpg"
            tilt="left"
          />
        </div>
      </div>
    </SectionShell>
  );
}
