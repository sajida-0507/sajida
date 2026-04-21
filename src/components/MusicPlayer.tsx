import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'AI Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/300/300'
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Future Beat',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/300/300'
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Retro Logic',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    cover: 'https://picsum.photos/seed/synth/300/300'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      if (total) {
        setProgress((current / total) * 100);
        setDuration(total);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTo = (parseFloat(e.target.value) / 100) * duration;
    if (audioRef.current) {
      audioRef.current.currentTime = seekTo;
      setProgress(parseFloat(e.target.value));
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-glass p-6 rounded-2xl w-full max-w-sm">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={skipForward}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="relative w-16 h-16 shrink-0"
        >
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full rounded-full object-cover border-2 border-neon-purple shadow-[0_0_15px_rgba(188,19,254,0.5)]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full border border-white/20" />
          </div>
        </motion.div>
        
        <div className="overflow-hidden">
          <h3 className="text-lg font-bold text-white truncate glow-purple">{currentTrack.title}</h3>
          <p className="text-sm text-white/50 truncate font-mono uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase tracking-tighter">
          <span>{formatTime(audioRef.current?.currentTime || 0)} / AUDIO_STREAM</span>
          <span>{formatTime(duration)} / END_OF_TRANSMISSION</span>
        </div>
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-pink to-neon-purple shadow-[0_0_10px_rgba(255,0,127,0.5)]"
            animate={{ width: `${progress}%` }}
          />
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={skipBackward} className="text-white/60 hover:text-neon-blue transition-colors">
          <SkipBack size={24} />
        </button>
        
        <button
          onClick={togglePlay}
          className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:bg-neon-pink hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-xl"
        >
          {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} className="ml-1" />}
        </button>
        
        <button onClick={skipForward} className="text-white/60 hover:text-neon-blue transition-colors">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-3 text-white/30 px-2 py-1 bg-black/20 rounded-lg">
        <Volume2 size={14} />
        <div className="flex-1 h-0.5 bg-white/10 rounded-full">
           <div className="w-2/3 h-full bg-neon-blue" />
        </div>
      </div>
    </div>
  );
};
