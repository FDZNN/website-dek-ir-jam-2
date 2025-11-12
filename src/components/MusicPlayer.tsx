import { useState, useRef } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { useAudio } from '@/contexts/AudioContext';

export const MusicPlayer: React.FC = () => {
  const { isPlaying, currentTime, duration, togglePlay, seek } = useAudio();
  const [isVisible, setIsVisible] = useState(true);
  const constraintsRef = useRef(null);

  // 💿 Ganti metadata di sini
  const TRACK_TITLE = 'The Only Exception';
  const TRACK_ARTIST = 'Paramore';

  // 🔊 Path audio dari folder /public/assets/audio
  const AUDIO_SRC = '/assets/audio/the-only-exception.mp3';

  const formatTime = (seconds: number) => {
    if (!seconds || !isFinite(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    seek(time);
  };

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x < -100) {
      setIsVisible(false);
    } else if (info.offset.x > 100) {
      setIsVisible(true);
    }
  };

  return (
    <motion.div
      ref={constraintsRef}
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pb-safe"
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        animate={{
          y: isVisible ? 0 : 100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: 'spring', damping: 20 }}
        className="w-full max-w-md"
      >
        <div className="glass-card mx-4 mb-4 rounded-2xl p-4 shadow-2xl">
          {/* Drag Indicator */}
          <div className="mb-3 flex justify-center">
            <div className="h-1 w-12 rounded-full bg-muted" />
          </div>

          {/* Player Content */}
          <div className="flex items-center gap-4">
            {/* Album Art */}
            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-primary to-accent shadow-lg">
              <div
                className={`h-full w-full flex items-center justify-center text-2xl ${
                  isPlaying ? 'animate-spin-cd' : 'animate-spin-cd-paused'
                }`}
              >
                💿
              </div>
            </div>

            {/* Controls */}
            <div className="flex-1 min-w-0">
              <div className="mb-2 flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md transition-all hover:scale-105 hover:bg-primary/90"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>

                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {TRACK_TITLE}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {TRACK_ARTIST}
                  </p>
                </div>
              </div>

              {/* Seek Bar */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground tabular-nums">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-secondary 
                    [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full 
                    [&::-webkit-slider-thumb]:bg-primary [&::-moz-range-thumb]:h-3 
                    [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:appearance-none 
                    [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-none 
                    [&::-moz-range-thumb]:bg-primary"
                />
                <span className="text-xs text-muted-foreground tabular-nums">
                  {formatTime(duration)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
