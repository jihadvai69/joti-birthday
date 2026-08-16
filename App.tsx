import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StarField } from './components/StarField';
import { CursorGlow } from './components/CursorGlow';
import { MusicControl } from './components/MusicControl';
import { Intro } from './components/sections/Intro';
import { BirthdayReveal } from './components/sections/BirthdayReveal';
import { NeverSayEnough } from './components/sections/NeverSayEnough';
import { OurStory } from './components/sections/OurStory';
import { LoveLetter } from './components/sections/LoveLetter';
import { OneThing } from './components/sections/OneThing';
import { MyPromise } from './components/sections/MyPromise';
import { FinalSurprise } from './components/sections/FinalSurprise';
import { AmbientMusic } from './utils/ambientMusic';

const EASE = [0.23, 1, 0.32, 1] as const;

export function App() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const music = useMemo(() => new AmbientMusic(), []);

  useEffect(() => () => music.dispose(), [music]);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  const handleOpen = useCallback(() => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Audio may only start from this user gesture.
    void music.start().then(() => setMusicPlaying(true));
  }, [music]);

  const toggleMusic = useCallback(() => {
    if (musicPlaying) {
      music.stop();
      setMusicPlaying(false);
    } else {
      void music.start().then(() => setMusicPlaying(true));
    }
  }, [music, musicPlaying]);

  return (
    <div className="relative min-h-[100svh] w-full bg-midnight text-moon antialiased">
      <StarField />
      <CursorGlow />

      <AnimatePresence>{!opened && <Intro onOpen={handleOpen} />}</AnimatePresence>

      <AnimatePresence>
        {opened &&
        <motion.main
          key="experience"
          initial={{ opacity: 0, filter: 'blur(18px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.6, delay: 0.35, ease: EASE }}
          className="relative z-10 w-full">
          
            <BirthdayReveal />
            <NeverSayEnough />
            <OurStory />
            <LoveLetter />
            <OneThing />
            <MyPromise />
            <FinalSurprise />
          </motion.main>
        }
      </AnimatePresence>

      {opened && <MusicControl playing={musicPlaying} onToggle={toggleMusic} />}
    </div>);

}