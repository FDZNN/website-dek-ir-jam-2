import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Preloader } from '@/components/Preloader';
import { Timeline1 } from '@/components/Timeline1';
import { Timeline2 } from '@/components/Timeline2';
import { ScrollingTimelines } from '@/components/ScrollingTimelines';
import { MusicPlayer } from '@/components/MusicPlayer';
import { AudioProvider, useAudio } from '@/contexts/AudioContext';
import { useToast } from '@/hooks/use-toast';

type Phase = 'preloader' | 't1' | 't2' | 'scrolling';

const AUDIO_SRC = '/assets/audio/the-only-exception.mp3';

const IndexContent = () => {
  const [phase, setPhase] = useState<Phase>('preloader');
  const [isPreloaderComplete, setIsPreloaderComplete] = useState(false);
  const { play } = useAudio();
  const { toast } = useToast();

  useEffect(() => {
    // Lock scroll during fixed phases
    if (phase === 't1' || phase === 't2') {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }

    return () => {
      document.body.classList.remove('scroll-locked');
    };
  }, [phase]);

  const handlePreloaderComplete = () => {
    setIsPreloaderComplete(true);
    setPhase('t1');
  };

  const handleYes = () => {
    setPhase('t2');
  };

  const handleNo = () => {
    toast({
      title: "Oh no! 😢",
      description: "But... but... it's Irr's birthday!",
      variant: "destructive",
    });
  };

  const handleT2Play = () => {
    play();
    setTimeout(() => {
      setPhase('scrolling');
    }, 500);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {phase === 'preloader' && (
          <Preloader key="preloader" onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      {phase === 't1' && (
        <Timeline1
          onYes={handleYes}
          onNo={handleNo}
          isPreloaderComplete={isPreloaderComplete}
        />
      )}

      {phase === 't2' && <Timeline2 onPlay={handleT2Play} />}

      {phase === 'scrolling' && (
        <>
          <ScrollingTimelines />
          <MusicPlayer />
        </>
      )}
    </div>
  );
};

const Index = () => {
  return (
    <AudioProvider audioSrc={AUDIO_SRC}>
      <IndexContent />
    </AudioProvider>
  );
};

export default Index;
