import { useState } from 'react';
import { Camera } from 'lucide-react';

interface MemoryFrameProps {
  src: string | null;
  caption: string;
  dateLabel?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
  placeholderHint?: string;
  onClick?: () => void;
  tilt?: 'left' | 'right' | 'none';
}

export function MemoryFrame({
  src,
  caption,
  dateLabel,
  aspect = 'portrait',
  placeholderHint,
  onClick,
  tilt = 'none',
}: MemoryFrameProps) {
  const [failed, setFailed] = useState(false);

  const aspectClass =
    aspect === 'landscape'
      ? 'aspect-[4/3]'
      : aspect === 'square'
        ? 'aspect-square'
        : 'aspect-[4/5]';

  const tiltClass =
    tilt === 'left'
      ? '-rotate-1 hover:rotate-0'
      : tilt === 'right'
        ? 'rotate-1 hover:rotate-0'
        : '';

  const showImage = Boolean(src) && !failed;

  return (
    <figure
      onClick={showImage ? onClick : undefined}
      className={`group rounded-sm border border-[#F7C6D4]/35 bg-[#7D3B53] p-3 pb-4 shadow-[0_14px_34px_rgba(38,12,22,0.35)] transition-all duration-300 ${tiltClass} ${
        showImage && onClick
          ? 'cursor-pointer hover:-translate-y-1 hover:border-[#F7C6D4]/70 hover:shadow-[0_20px_42px_rgba(38,12,22,0.5)]'
          : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden rounded-[2px] bg-[#5B273A] ${aspectClass}`}>
        {showImage ? (
          <img
            src={src!}
            alt={caption}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
            <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7C6D4]/40 bg-[#6D3147] text-[#F7C6D4]">
              <Camera className="h-5 w-5" />
            </div>
            <p className="font-serif text-lg italic text-[#FFF9FB]/90">Our Memory Frame 🤍</p>
            {placeholderHint && (
              <p className="mt-1 text-[11px] tracking-wide text-[#F2D8E0]/80">
                {placeholderHint}
              </p>
            )}
          </div>
        )}
      </div>

      <figcaption className="mt-3 px-1 text-center">
        <p className="font-hand text-xl leading-snug text-[#FFF9FB]">{caption}</p>
        {dateLabel && (
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F7C6D4]">{dateLabel}</p>
        )}
      </figcaption>
    </figure>
  );
}
