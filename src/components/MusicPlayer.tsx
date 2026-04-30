import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';
import { DUMMY_TRACKS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio block:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTimeStr = formatTime(audioRef.current?.currentTime || 0);
  const durationStr = formatTime(audioRef.current?.duration || 0);

  return (
    <div className="h-full px-8 flex items-center gap-12 relative">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={handleNext}
      />

      {/* Left: Track Info */}
      <div className="flex items-center gap-4 w-64 shrink-0">
        <div className="w-12 h-12 bg-slate-800 rounded overflow-hidden flex items-center justify-center border border-white/10 shrink-0">
          <motion.img 
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src={currentTrack.cover} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold truncate text-white uppercase tracking-tight">{currentTrack.title}</p>
          <p className="text-xs text-slate-500 truncate uppercase font-mono tracking-tighter">Neural Symphony</p>
        </div>
      </div>

      {/* Center: Controls & Progress */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-8">
          <button 
            onClick={handlePrev}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <SkipBack className="w-5 h-5 focus:fill-white" />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-black ml-1" />}
          </button>

          <button 
            onClick={handleNext}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <SkipForward className="w-5 h-5 focus:fill-white" />
          </button>
        </div>

        <div className="w-full max-w-xl flex items-center gap-3 text-[10px] font-mono text-slate-500 tracking-widest">
          <span className="w-8">{currentTimeStr}</span>
          <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-cyan-400 shadow-[0_0_10px_#06b6d4] transition-all duration-300 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="w-8">{durationStr}</span>
        </div>
      </div>

      {/* Right: Volume/Extra */}
      <div className="w-64 flex items-center justify-end gap-3 shrink-0">
        <Volume2 className="w-4 h-4 text-slate-500" />
        <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-slate-400"></div>
        </div>
        <div className="hidden xl:flex ml-4 flex-col items-end opacity-20">
            <span className="text-[8px] font-mono leading-none tracking-tighter">HD AUDIO</span>
            <span className="text-[8px] font-mono leading-none tracking-tighter">STEREO</span>
        </div>
      </div>
    </div>
  );
};
