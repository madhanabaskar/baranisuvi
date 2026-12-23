import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, Music, Pause, Play, RotateCcw, X } from 'lucide-react';
import { STORY_CONTENT } from '../data/storyContent';
import type { MusicController } from '../hooks/useMusicController';
import { SectionShell } from './SectionShell';

interface FinalLetterSectionProps {
  music: MusicController;
}

export function FinalLetterSection({ music }: FinalLetterSectionProps) {
  const {
    number,
    label,
    title,
    songButtonLabel,
    envelopePrompt,
    salutation,
    paragraphs,
    signature,
    closingNote,
  } = STORY_CONTENT.finalLetter;

  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const leaveLetterRef = useRef(music.leaveLetterSection);
  leaveLetterRef.current = music.leaveLetterSection;

  const activeTrackRef = useRef(music.activeTrack);
  activeTrackRef.current = music.activeTrack;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && activeTrackRef.current === 'letter') {
          leaveLetterRef.current();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    music.switchToLetterMusic();
  };

  const handleCloseLetter = () => {
    setIsEnvelopeOpen(false);
    music.leaveLetterSection();
  };

  const handleSongButton = () => {
    if (music.activeTrack !== 'letter') {
      music.switchToLetterMusic();
    } else {
      music.togglePlayPause();
    }
  };

  const isLetterPlaying = music.activeTrack === 'letter' && music.isPlaying;

  return (
    <div ref={containerRef}>
      <SectionShell id="final-letter" eyebrow={number} label={label} title={title} variant="ivory">
        {isEnvelopeOpen && (
          <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSongButton}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F7C6D4]/55 bg-[#7D3B53] px-5 py-2.5 text-sm font-medium text-[#FFF9FB] shadow-xs transition hover:border-[#F7C6D4] hover:bg-[#8E4560] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C6D4]"
            >
              {isLetterPlaying ? (
                <Pause className="h-4 w-4 text-[#F7C6D4]" />
              ) : (
                <Play className="h-4 w-4 text-[#F7C6D4]" />
              )}
              <Music className="h-3.5 w-3.5 text-[#F7C6D4]" />
              <span>{songButtonLabel}</span>
            </button>

            <button
              type="button"
              onClick={music.replayLetterMusic}
              aria-label="Replay letter song"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F7C6D4]/35 bg-[#6D3147] px-4 py-2.5 text-xs font-medium text-[#F2D8E0] transition hover:border-[#F7C6D4] hover:text-[#FFF9FB]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#F7C6D4]" />
              <span>Replay Song</span>
            </button>

            <button
              type="button"
              onClick={handleCloseLetter}
              aria-label="Close letter and resume main song"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F7C6D4]/35 bg-[#6D3147] px-4 py-2.5 text-xs font-medium text-[#F2D8E0] transition hover:border-[#F7C6D4] hover:text-[#FFF9FB]"
            >
              <X className="h-3.5 w-3.5 text-[#F7C6D4]" />
              <span>Close Letter</span>
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!isEnvelopeOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
              className="mx-auto max-w-md"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#F7C6D4]/45 bg-[#6D3147] px-8 py-12 text-center shadow-[0_18px_45px_rgba(38,12,22,0.35)] transition-all hover:-translate-y-1 hover:border-[#F7C6D4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C6D4]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-20 border-b border-[#F7C6D4]/25 bg-[#7D3B53]/70"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />

                <span className="relative z-10 mb-3.5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F7C6D4]/55 bg-[#5B273A] text-[#F7C6D4] shadow-md transition-transform duration-300 group-hover:scale-110">
                  <MailOpen className="h-6 w-6" />
                </span>

                <p className="relative z-10 font-serif text-2xl font-medium text-[#FFF9FB]">
                  For Suvii 🤍
                </p>
                <p className="relative z-10 mt-1.5 text-xs uppercase tracking-[0.22em] text-[#F7C6D4]">
                  {envelopePrompt}
                </p>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="open-letter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="paper-texture mx-auto max-w-2xl rounded-2xl border border-[#F7C6D4]/45 bg-[#6D3147] p-6 sm:p-10 shadow-[0_20px_50px_rgba(38,12,22,0.38)]"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#F7C6D4]/25 pb-3.5">
                <span className="font-hand text-3xl font-semibold text-[#FFF9FB]">
                  {salutation}
                </span>
                <span className="text-lg">🤍</span>
              </div>

              <div className="space-y-4 font-hand text-[1.4rem] sm:text-[1.55rem] leading-[1.65] text-[#FFF9FB]/95">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#F7C6D4]/25 pt-5 text-right">
                <p className="font-hand text-3xl font-semibold text-[#F7C6D4]">{signature}</p>
              </div>

              <div className="mt-7 rounded-xl border border-[#F7C6D4]/25 bg-[#5B273A]/75 p-4 text-center">
                <p className="font-serif text-lg italic text-[#FFF9FB]">{closingNote}</p>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </SectionShell>
    </div>
  );
}
