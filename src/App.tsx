import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Play } from 'lucide-react';
import { DUMMY_TRACKS } from './constants';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('snake-high-score');
    return saved ? parseInt(saved, 10) : 0;
  });

  // Sync state between SnakeGame component and this parent
  const handleScoreUpdate = (score: number) => {
    setCurrentScore(score);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="w-full h-screen bg-[#0a0a0b] text-slate-100 font-sans flex flex-col overflow-hidden border-8 border-[#111114]">
      {/* Header */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0b] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center">
            <div className="w-4 h-4 bg-[#0a0a0b] rounded-full"></div>
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-white">
            NEON<span className="text-cyan-400 font-black">PULSE</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-12">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Current Score</span>
            <span className="text-2xl font-mono text-cyan-400 leading-none">{currentScore.toString().padStart(6, '0')}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Session Record</span>
            <span className="text-2xl font-mono text-pink-500 leading-none">{highScore.toString().padStart(6, '0')}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Library */}
        <aside className="w-72 border-r border-white/10 bg-[#0c0c0e] p-6 flex flex-col gap-6 overflow-hidden hidden lg:flex">
          <div className="space-y-4 flex-1 overflow-y-auto">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-4">Music Library</h2>
            <div className="space-y-2">
              {DUMMY_TRACKS.map((track, i) => (
                <div 
                  key={track.id}
                  className={`group p-3 rounded-lg border flex items-center gap-3 cursor-pointer transition-all ${
                    i === 0 
                    ? 'bg-white/5 border-white/5 border-l-2 border-l-cyan-400' 
                    : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center shrink-0">
                    <Play className={`w-4 h-4 ${i === 0 ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'}`} fill="currentColor" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{track.title}</p>
                    <p className="text-xs text-slate-500 truncate">{track.artist}</p>
                  </div>
                  <span className="ml-auto text-[10px] font-mono text-slate-600">03:42</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-cyan-900/20 to-pink-900/10 border border-white/5">
            <p className="text-[10px] uppercase font-bold text-cyan-400 mb-1">System Intel</p>
            <p className="text-xs text-slate-400 italic">"Eat energy nodes to synchronize the synth waves. Perfection is key."</p>
          </div>
        </aside>

        {/* Center: Snake Game */}
        <section className="flex-1 bg-[#0a0a0b] flex items-center justify-center relative p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a2e_0%,_transparent_70%)] opacity-30 pointer-events-none"></div>
          <div className="w-full max-w-xl">
            <SnakeGame onScoreUpdate={handleScoreUpdate} />
          </div>
        </section>

        {/* Right Sidebar: Stats */}
        <aside className="w-72 border-l border-white/10 bg-[#0c0c0e] p-6 flex flex-col gap-6 hidden lg:flex">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Active Visualizer</h2>
          
          <div className="flex-1 flex items-end justify-between gap-1 pb-4">
            <div className="w-3 h-[20%] bg-cyan-500/30 rounded-t-sm animate-[pulse_2s_infinite]"></div>
            <div className="w-3 h-[45%] bg-cyan-500/50 rounded-t-sm animate-[pulse_1.5s_infinite]"></div>
            <div className="w-3 h-[80%] bg-cyan-400 rounded-t-sm shadow-[0_0_10px_rgba(6,182,212,0.4)] animate-[pulse_1.7s_infinite]"></div>
            <div className="w-3 h-[60%] bg-pink-500 rounded-t-sm shadow-[0_0_10px_rgba(236,72,153,0.4)] animate-[pulse_1.2s_infinite]"></div>
            <div className="w-3 h-[90%] bg-cyan-400 rounded-t-sm animate-[pulse_1.9s_infinite]"></div>
            <div className="w-3 h-[30%] bg-cyan-500/40 rounded-t-sm animate-[pulse_1.4s_infinite]"></div>
            <div className="w-3 h-[55%] bg-pink-500 rounded-t-sm animate-[pulse_1.6s_infinite]"></div>
            <div className="w-3 h-[25%] bg-cyan-500/20 rounded-t-sm animate-[pulse_1.8s_infinite]"></div>
          </div>

          <div className="pt-6 border-t border-white/5 space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500">
                <span>Game Speed</span>
                <span>1.2x</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[40%] h-full bg-cyan-400 rounded-full shadow-[0_0_8px_#06b6d4]"></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500">
                <span>Neural Bandwidth</span>
                <span>94%</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-pink-400 rounded-full shadow-[0_0_8px_#ec4899]"></div>
              </div>
            </div>

            <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500 border-t border-white/5 pt-4">
              <span>Bass Sync</span>
              <span className="text-cyan-400">Enabled</span>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Player */}
      <footer className="h-24 border-t border-white/10 bg-[#0a0a0b] shrink-0">
        <MusicPlayer />
      </footer>
    </div>
  );
}

