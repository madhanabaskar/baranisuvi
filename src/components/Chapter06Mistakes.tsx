import { STORY_CONTENT } from '../data/storyContent';
import { SectionShell } from './SectionShell';

export function Chapter06Mistakes() {
  const { number, label, title, paragraphs } = STORY_CONTENT.chapter06;

  return (
    <SectionShell id="chapter-06" eyebrow={number} label={label} title={title} variant="ivory">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#F7C6D4]/35 bg-[#6D3147] p-6 sm:p-9 shadow-[0_14px_34px_rgba(38,12,22,0.28)]">
        <div className="mb-5 flex items-center justify-between border-b border-[#F7C6D4]/20 pb-3.5">
          <span className="font-hand text-2xl text-[#F7C6D4]">From my heart, Suvii...</span>
          <span className="text-sm">🤍</span>
        </div>

        <div className="space-y-4 font-serif text-xl sm:text-[1.3rem] leading-[1.8] text-[#FFF9FB]">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <span className="font-hand text-2xl text-[#F7C6D4]">— Sincerely, Barani 🤍</span>
        </div>
      </div>
    </SectionShell>
  );
}
