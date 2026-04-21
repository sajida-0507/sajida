import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Trophy, Music as MusicIcon, Gamepad2, Settings } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      {/* Navigation / Header */}
      <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-glass rounded-xl flex items-center justify-center border-neon-pink/30 border">
            <Gamepad2 className="text-neon-pink glow-pink" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tighter text-white glow-blue glitch-text" data-text="VIBESNAKE">
            VIBE<span className="text-neon-pink">SNAKE</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">NEURAL_STATUS</span>
            <span className="text-sm font-mono text-neon-green flex items-center gap-2">
              <span className="w-2 h-2 bg-neon-green rounded-full animate-ping" />
              CONSCIOUSNESS_GRID_ACTIVE
            </span>
          </div>
          <button className="w-10 h-10 bg-glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
            <Settings size={20} className="text-white/60" />
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="container max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-12 mb-12">
        
        {/* Left Section: Stats & Player (Desktop) */}
        <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-glass p-6 rounded-2xl space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-white/40 uppercase tracking-widest block">DATA_HARVEST</span>
                <div className="text-3xl font-mono font-bold text-white glow-blue leading-none">{score}</div>
              </div>
              <Trophy className="text-neon-blue" size={32} />
            </div>
            
            <div className="h-px bg-white/10" />
            
            <div className="flex items-center justify-between opacity-60">
              <div className="space-y-1">
                <span className="text-[10px] text-white/40 uppercase tracking-widest block">MAX_EVOLUTION</span>
                <div className="text-xl font-mono font-bold text-white leading-none">{highScore}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <MusicPlayer />
          </motion.div>
        </div>

        {/* Center: Snake Game */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[500px]">
            <SnakeGame onScoreUpdate={handleScoreUpdate} />
            
            {/* Game Overlay Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-neon-blue opacity-50" />
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-neon-pink opacity-50" />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-neon-purple opacity-50" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-neon-green opacity-50" />
          </div>
          
          <div className="mt-8 text-center text-white/40 font-mono text-xs uppercase tracking-widest space-y-2">
            <p>Use [Arrow Keys] to Navigate</p>
            <p className="opacity-60">Snake follows your Rhythm</p>
          </div>
        </div>

        {/* Right Section: Info/Extra (Desktop Only) */}
        <div className="hidden lg:col-span-3 lg:flex flex-col gap-6 order-3">
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="bg-glass p-6 rounded-2xl"
          >
            <h3 className="text-sm font-mono text-white/80 border-b border-white/10 pb-4 mb-4 flex items-center gap-2">
              <MusicIcon size={16} className="text-neon-pink" /> 
              NOW PLAYING
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-default group">
                   <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[10px] font-mono group-hover:bg-neon-pink group-hover:text-black">0{i}</div>
                   <div className="text-[11px] font-mono tracking-tighter truncate uppercase italic">Sector_Grid_0{i}.wav</div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.2 }}
             className="bg-neon-pink/10 border border-neon-pink/20 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-neon-pink/20 blur-3xl rounded-full" />
            <h4 className="text-neon-pink font-bold text-sm mb-2 glow-pink">HINT</h4>
            <p className="text-xs text-white/60 leading-relaxed font-mono">
              The game speed increases with your score. Keep the flow to survive the digital matrix.
            </p>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <div className="scanline" />
      <footer className="fixed bottom-0 left-0 w-full p-6 flex justify-center items-center z-50 pointer-events-none">
        <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-mono">
          UNAUTHORIZED_NEURAL_LINK // NODE_ID: {Math.random().toString(16).slice(2, 10).toUpperCase()}
        </span>
      </footer>
    </div>
  );
}
