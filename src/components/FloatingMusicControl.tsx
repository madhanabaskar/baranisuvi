import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, VolumeX } from 'lucide-react';
import { AUDIO_TRACKS } from '../data/storyContent';
import type { MusicController } from '../hooks/useMusicController';

interface FloatingMusicControlProps {
  music: MusicController;
}

export function FloatingMusicControl({ music }: FloatingMusicControlProps) {
  if (!music.hasStarted) return null;

  const isLetter = music.activeTrack === 'letter';
  const currentLabel = isLetter ? AUDIO_TRACKS.letter.label : AUDIO_TRACKS.intro.label;
  const currentKey = isLetter ? 'letter' : 'intro';
  const isMissing = music.trackStatus[currentKey] === 'missing';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2"
    >
      <button
        type="button"
        onClick={music.togglePlayPause}
        aria-label={music.isPlaying ? 'Pause background music' : 'Play background music'}
        title={
          isMissing
            ? `Place audio at /music/${currentKey}-song.mp3`
            : music.isPlaying
              ? `Pause ${currentLabel}`
              : `Play ${currentLabel}`
        }
        className="group flex items-center gap-2.5 rounded-full border border-[#F7C6D4]/45 bg-[#7D3B53]/92 px-4 py-2 text-xs font-medium text-[#FFF9FB] shadow-lg shadow-black/30 backdrop-blur-md transition-all hover:border-[#F7C6D4] hover:bg-[#8E4560] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C6D4]"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#5B273A] text-[#F7C6D4]">
          {music.isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : music.isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
          {music.isPlaying && !isMissing && (
            <span className="absolute -inset-0.5 animate-ping rounded-full border border-[#F7C6D4]/50" />
          )}
        </span>

        <div className="flex flex-col items-start text-left">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#FFF9FB]">
            <Music className="h-3 w-3 text-[#F7C6D4]" />
            {currentLabel}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={isMissing ? 'missing' : music.isPlaying ? 'playing' : 'paused'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[10px] text-[#F2D8E0]"
            >
              {isMissing
                ? 'Audio ready when MP3 added'
                : music.isPlaying
                  ? 'Playing softly'
                  : 'Paused'}
            </motion.span>
          </AnimatePresence>
        </div>
      </button>
    </motion.div>
  );
}
