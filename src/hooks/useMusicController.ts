import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AUDIO_TRACKS } from '../data/storyContent';

export type ActiveTrack = 'none' | 'intro' | 'letter';

const SESSION_MUTE_KEY = 'baranisuvi_music_muted';
const TARGET_VOLUME = 0.65;

export interface MusicController {
  activeTrack: ActiveTrack;
  isPlaying: boolean;
  isMuted: boolean;
  hasStarted: boolean;
  trackStatus: Record<'intro' | 'letter', 'idle' | 'ready' | 'missing'>;
  startIntroMusic: () => void;
  switchToLetterMusic: () => void;
  leaveLetterSection: () => void;
  togglePlayPause: () => void;
  replayLetterMusic: () => void;
  resetForReplay: () => void;
}

/**
 * Dual-track HTML Audio API controller with smooth volume fades,
 * mutual exclusion between Track 1 (intro/story) and Track 2 (letter),
 * seamless resume of Track 1 from its paused position after leaving the letter,
 * session mute preference, and graceful missing-file handling.
 */
export function useMusicController(): MusicController {
  const introRef = useRef<HTMLAudioElement | null>(null);
  const letterRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimersRef = useRef<{ intro?: number; letter?: number }>({});

  const [activeTrack, setActiveTrack] = useState<ActiveTrack>('none');
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_MUTE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [trackStatus, setTrackStatus] = useState<Record<'intro' | 'letter', 'idle' | 'ready' | 'missing'>>({
    intro: 'idle',
    letter: 'idle',
  });

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const activeTrackRef = useRef(activeTrack);
  activeTrackRef.current = activeTrack;

  const hasStartedRef = useRef(hasStarted);
  hasStartedRef.current = hasStarted;

  const clearFade = useCallback((key: 'intro' | 'letter') => {
    const id = fadeTimersRef.current[key];
    if (id !== undefined) {
      window.clearInterval(id);
      fadeTimersRef.current[key] = undefined;
    }
  }, []);

  const fadeAudio = useCallback(
    (
      audio: HTMLAudioElement | null,
      key: 'intro' | 'letter',
      toVolume: number,
      durationMs: number,
      onDone?: () => void
    ) => {
      if (!audio) {
        onDone?.();
        return;
      }
      clearFade(key);
      const fromVolume = audio.volume;
      const steps = Math.max(1, Math.round(durationMs / 40));
      const stepDelta = (toVolume - fromVolume) / steps;
      let currentStep = 0;

      fadeTimersRef.current[key] = window.setInterval(() => {
        currentStep += 1;
        if (currentStep >= steps) {
          audio.volume = Math.max(0, Math.min(1, toVolume));
          clearFade(key);
          onDone?.();
        } else {
          audio.volume = Math.max(0, Math.min(1, fromVolume + stepDelta * currentStep));
        }
      }, 40);
    },
    [clearFade]
  );

  useEffect(() => {
    const intro = new Audio();
    intro.src = AUDIO_TRACKS.intro.src;
    intro.loop = true;
    intro.preload = 'metadata';
    intro.volume = 0;

    const letter = new Audio();
    letter.src = AUDIO_TRACKS.letter.src;
    letter.loop = true;
    letter.preload = 'metadata';
    letter.volume = 0;

    const onIntroReady = () => setTrackStatus((prev) => ({ ...prev, intro: 'ready' }));
    const onIntroError = () => setTrackStatus((prev) => ({ ...prev, intro: 'missing' }));
    const onLetterReady = () => setTrackStatus((prev) => ({ ...prev, letter: 'ready' }));
    const onLetterError = () => setTrackStatus((prev) => ({ ...prev, letter: 'missing' }));

    intro.addEventListener('canplaythrough', onIntroReady);
    intro.addEventListener('error', onIntroError);
    letter.addEventListener('canplaythrough', onLetterReady);
    letter.addEventListener('error', onLetterError);

    introRef.current = intro;
    letterRef.current = letter;

    return () => {
      clearFade('intro');
      clearFade('letter');
      intro.pause();
      letter.pause();
      intro.removeEventListener('canplaythrough', onIntroReady);
      intro.removeEventListener('error', onIntroError);
      letter.removeEventListener('canplaythrough', onLetterReady);
      letter.removeEventListener('error', onLetterError);
      introRef.current = null;
      letterRef.current = null;
    };
  }, [clearFade]);

  const safePlay = useCallback(
    async (audio: HTMLAudioElement | null, key: 'intro' | 'letter', seekTo?: number) => {
      if (!audio) return false;
      try {
        if (seekTo !== undefined) {
          if (audio.readyState >= 1) {
            audio.currentTime = seekTo;
          } else {
            const applySeek = () => {
              audio.currentTime = seekTo;
              audio.removeEventListener('loadedmetadata', applySeek);
            };
            audio.addEventListener('loadedmetadata', applySeek);
          }
        }
        audio.volume = 0;
        await audio.play();
        fadeAudio(audio, key, TARGET_VOLUME, 1000);
        return true;
      } catch {
        return false;
      }
    },
    [fadeAudio]
  );

  const startIntroMusic = useCallback(() => {
    setHasStarted(true);
    setActiveTrack('intro');

    if (letterRef.current) {
      clearFade('letter');
      letterRef.current.pause();
      letterRef.current.currentTime = 0;
    }

    if (isMutedRef.current) {
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    void safePlay(introRef.current, 'intro');
  }, [clearFade, safePlay]);

  const switchToLetterMusic = useCallback(() => {
    setHasStarted(true);
    setActiveTrack('letter');

    // Pause Track 1 WITHOUT resetting its currentTime so it resumes seamlessly later
    if (introRef.current && !introRef.current.paused) {
      fadeAudio(introRef.current, 'intro', 0, 600, () => {
        introRef.current?.pause();
      });
    }

    if (isMutedRef.current) {
      setIsPlaying(false);
      return;
    }

    if (letterRef.current) {
      setIsPlaying(true);
      void safePlay(letterRef.current, 'letter', AUDIO_TRACKS.letter.startTime);
    }
  }, [fadeAudio, safePlay]);

  const leaveLetterSection = useCallback(() => {
    if (activeTrackRef.current !== 'letter') return;

    if (letterRef.current && !letterRef.current.paused) {
      fadeAudio(letterRef.current, 'letter', 0, 600, () => {
        letterRef.current?.pause();
      });
    }

    setActiveTrack('intro');
    // Resume Track 1 from exact saved currentTime if not muted
    if (!isMutedRef.current && hasStartedRef.current) {
      setIsPlaying(true);
      void safePlay(introRef.current, 'intro');
    } else {
      setIsPlaying(false);
    }
  }, [fadeAudio, safePlay]);

  const togglePlayPause = useCallback(() => {
    const currentKey: 'intro' | 'letter' = activeTrackRef.current === 'letter' ? 'letter' : 'intro';
    const targetAudio = currentKey === 'letter' ? letterRef.current : introRef.current;

    if (isPlaying && !isMutedRef.current) {
      setIsMuted(true);
      setIsPlaying(false);
      try {
        sessionStorage.setItem(SESSION_MUTE_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
      if (targetAudio) {
        fadeAudio(targetAudio, currentKey, 0, 450, () => {
          targetAudio.pause();
        });
      }
    } else {
      setIsMuted(false);
      setIsPlaying(true);
      if (activeTrackRef.current === 'none') {
        setActiveTrack('intro');
      }
      try {
        sessionStorage.setItem(SESSION_MUTE_KEY, 'false');
      } catch {
        // Ignore storage errors
      }
      void safePlay(targetAudio, currentKey);
    }
  }, [fadeAudio, isPlaying, safePlay]);

  const replayLetterMusic = useCallback(() => {
    setIsMuted(false);
    try {
      sessionStorage.setItem(SESSION_MUTE_KEY, 'false');
    } catch {
      // Ignore storage errors
    }

    if (introRef.current && !introRef.current.paused) {
      introRef.current.pause();
    }

    setActiveTrack('letter');
    setIsPlaying(true);
    if (letterRef.current) {
      void safePlay(letterRef.current, 'letter', AUDIO_TRACKS.letter.startTime);
    }
  }, [safePlay]);

  const resetForReplay = useCallback(() => {
    if (letterRef.current && !letterRef.current.paused) {
      fadeAudio(letterRef.current, 'letter', 0, 500, () => {
        if (letterRef.current) {
          letterRef.current.pause();
          letterRef.current.currentTime = 0;
        }
      });
    }
    setActiveTrack('intro');
    if (introRef.current) {
      introRef.current.currentTime = 0;
      if (!isMutedRef.current) {
        setIsPlaying(true);
        void safePlay(introRef.current, 'intro');
      }
    }
  }, [fadeAudio, safePlay]);

  return useMemo(
    () => ({
      activeTrack,
      isPlaying,
      isMuted,
      hasStarted,
      trackStatus,
      startIntroMusic,
      switchToLetterMusic,
      leaveLetterSection,
      togglePlayPause,
      replayLetterMusic,
      resetForReplay,
    }),
    [
      activeTrack,
      isPlaying,
      isMuted,
      hasStarted,
      trackStatus,
      startIntroMusic,
      switchToLetterMusic,
      leaveLetterSection,
      togglePlayPause,
      replayLetterMusic,
      resetForReplay,
    ]
  );
}
