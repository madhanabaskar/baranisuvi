import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useMusicController } from './hooks/useMusicController';
import { OpeningScreen } from './components/OpeningScreen';
import { FloatingHeartsAndSparkles } from './components/FloatingHeartsAndSparkles';
import { FloatingMusicControl } from './components/FloatingMusicControl';
import { HeroSection } from './components/HeroSection';
import { Chapter01Beginnings } from './components/Chapter01Beginnings';
import { Chapter02FirstCalls } from './components/Chapter02FirstCalls';
import { Chapter03SchoolDays } from './components/Chapter03SchoolDays';
import { Chapter04Distance } from './components/Chapter04Distance';
import { Chapter05Gallery } from './components/Chapter05Gallery';
import { Chapter06Mistakes } from './components/Chapter06Mistakes';
import { Chapter07ThingsYouLove } from './components/Chapter07ThingsYouLove';
import { Chapter08Fear } from './components/Chapter08Fear';
import { Chapter09FutureDream } from './components/Chapter09FutureDream';
import { FinalLetterSection } from './components/FinalLetterSection';
import { FinalScreen } from './components/FinalScreen';

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const music = useMusicController();

  const handleOpenSurprise = () => {
    setIsOpened(true);
    music.startIntroMusic();
  };

  const handleReplayStory = () => {
    music.resetForReplay();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#5B273A] text-[#FFF9FB]">
      <FloatingHeartsAndSparkles density="rich" />

      <AnimatePresence>
        {!isOpened && <OpeningScreen onOpen={handleOpenSurprise} />}
      </AnimatePresence>

      {isOpened && (
        <>
          <FloatingMusicControl music={music} />

          <main>
            <HeroSection />
            <Chapter01Beginnings />
            <Chapter02FirstCalls />
            <Chapter03SchoolDays />
            <Chapter04Distance />
            <Chapter05Gallery />
            <Chapter06Mistakes />
            <Chapter07ThingsYouLove />
            <Chapter08Fear />
            <Chapter09FutureDream />
            <FinalLetterSection music={music} />
            <FinalScreen onReplay={handleReplayStory} />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
