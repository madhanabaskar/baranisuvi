import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { STORY_CONTENT, type MediaItem } from '../data/storyContent';
import { SectionShell } from './SectionShell';
import { MemoryFrame } from './MemoryFrame';

export function Chapter05Gallery() {
  const {
    number,
    label,
    title,
    specialMemoryTitle,
    specialMemoryParagraphs,
    galleryItems,
    videoItem,
  } = STORY_CONTENT.chapter05;

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const activeImages = galleryItems.filter((item): item is MediaItem & { src: string } =>
    Boolean(item.src)
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight' && activeImages.length > 0) {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % activeImages.length));
      }
      if (e.key === 'ArrowLeft' && activeImages.length > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + activeImages.length) % activeImages.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, activeImages.length]);

  const openLightbox = (item: MediaItem) => {
    const idx = activeImages.findIndex((img) => img.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <SectionShell id="chapter-05" eyebrow={number} label={label} title={title} variant="blush">
      <div className="mx-auto mb-9 max-w-3xl rounded-2xl border border-[#F7C6D4]/30 bg-[#7D3B53] p-6 sm:p-8 shadow-[0_12px_32px_rgba(38,12,22,0.28)]">
        <p className="mb-3.5 text-center font-serif text-2xl font-medium text-[#FFF9FB]">
          {specialMemoryTitle}
        </p>
        <div className="space-y-3.5 text-base sm:text-lg leading-[1.8] text-[#FFF9FB]/95">
          {specialMemoryParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {galleryItems.map((item, idx) => (
          <MemoryFrame
            key={item.id}
            src={item.src}
            caption={item.caption}
            dateLabel={item.dateLabel}
            aspect={item.aspect ?? 'portrait'}
            placeholderHint={item.placeholderHint}
            tilt={idx % 2 === 0 ? 'left' : 'right'}
            onClick={item.src ? () => openLightbox(item) : undefined}
          />
        ))}
      </div>

      <div className="mx-auto mt-9 max-w-2xl rounded-2xl border border-[#F7C6D4]/30 bg-[#7D3B53] p-4 sm:p-5 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F7C6D4]">
            <Film className="h-4 w-4" />
            <span>{videoItem.dateLabel ?? 'Our Video'}</span>
          </div>
          <span className="text-xs">🤍</span>
        </div>

        {videoItem.src && !videoFailed ? (
          <video
            src={videoItem.src}
            controls
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="mx-auto max-h-[460px] w-full rounded-xl bg-[#5B273A] object-contain"
          />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#F7C6D4]/40 bg-[#5B273A]/70 p-6 text-center">
            <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7C6D4]/40 bg-[#6D3147] text-[#F7C6D4]">
              <Film className="h-5 w-5" />
            </div>
            <p className="font-serif text-xl italic text-[#FFF9FB]">Our Video Memory 🤍</p>
            <p className="mt-1 text-xs tracking-wide text-[#F2D8E0]/80">
              {videoItem.placeholderHint}
            </p>
          </div>
        )}

        <p className="mt-3 text-center font-hand text-xl text-[#FFF9FB]">{videoItem.caption}</p>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && activeImages[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3C1725]/94 p-4 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image viewer"
              className="absolute top-5 right-5 rounded-full bg-[#FFF9FB]/15 p-2.5 text-[#FFF9FB] transition hover:bg-[#FFF9FB]/25"
            >
              <X className="h-5 w-5" />
            </button>

            {activeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + activeImages.length) % activeImages.length
                    );
                  }}
                  aria-label="Previous photo"
                  className="absolute left-4 rounded-full bg-[#FFF9FB]/15 p-2.5 text-[#FFF9FB] transition hover:bg-[#FFF9FB]/25"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % activeImages.length);
                  }}
                  aria-label="Next photo"
                  className="absolute right-4 rounded-full bg-[#FFF9FB]/15 p-2.5 text-[#FFF9FB] transition hover:bg-[#FFF9FB]/25"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className="max-h-[85vh] max-w-4xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImages[lightboxIndex].src}
                alt={activeImages[lightboxIndex].caption}
                className="mx-auto max-h-[75vh] rounded-lg object-contain shadow-2xl"
              />
              <p className="mt-4 font-hand text-2xl text-[#FFF9FB]">
                {activeImages[lightboxIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
