import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, ListMusic } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Track } from '../types';

export const TRACKS: Track[] = [
  { id: '1', title: 'Neural Synth Protocol v2', artist: 'AI SoundForge', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: '2', title: 'Neon Grid Runner', artist: 'CyberMatrix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: '3', title: 'Digital Horizon Matrix', artist: 'NetRunr', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = TRACKS[currentTrackIdx];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      if (isPlaying) {
         const playPromise = audioRef.current.play();
         if (playPromise !== undefined) {
             playPromise.catch(() => setIsPlaying(false));
         }
      } else {
         audioRef.current.pause();
      }
    }
  }, [currentTrackIdx, isPlaying, volume]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => setCurrentTrackIdx((prev) => (prev + 1) % TRACKS.length);
  const handlePrev = () => setCurrentTrackIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  
  const toggleMute = () => {
     setVolume(v => v === 0 ? 0.5 : 0);
  };

  return (
    <div className="bg-[#050505] border-4 border-[#f0f] p-5 shadow-[-8px_8px_0_#0ff] w-full flex flex-col gap-5">
      <audio 
        ref={audioRef} 
        src={track.url} 
        onEnded={handleNext}
      />
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 shrink-0 border-4 border-[#0ff] bg-[#f0f] text-black flex items-center justify-center shadow-[-4px_4px_0_#0ff] ${isPlaying ? 'animate-spin cursor-default' : ''}`} style={{ animationDuration: '4s', animationTimingFunction: 'steps(4)' }}>
          <ListMusic size={26} />
        </div>
        <div className="flex-1 min-w-0">
           <h3 className="text-[#0ff] text-xs font-bold truncate tracking-widest uppercase drop-shadow-[2px_2px_0_#f0f]">{track.title}</h3>
           <p className="text-[#f0f] font-pixel text-[8px] mt-2 truncate uppercase glitch" data-text={track.artist}>ARTIST / {track.artist}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between border-t-2 border-[#0ff] border-dashed pt-4">
        <div className="flex items-center gap-6">
          <button onClick={handlePrev} className="text-[#f0f] hover:text-white transition-all drop-shadow-[2px_2px_0_#0ff] hover:scale-110 active:scale-95">
            <SkipBack size={24} />
          </button>
          <button onClick={handlePlayPause} className="text-[#0ff] hover:text-white transition-all drop-shadow-[2px_2px_0_#f0f] hover:scale-110 active:scale-95">
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
          </button>
          <button onClick={handleNext} className="text-[#f0f] hover:text-white transition-all drop-shadow-[2px_2px_0_#0ff] hover:scale-110 active:scale-95">
            <SkipForward size={24} />
          </button>
        </div>
        <div className="flex items-center gap-2">
            <button onClick={toggleMute} className="text-[#0ff] hover:text-white transition-all drop-shadow-[2px_2px_0_#f0f] active:scale-95">
              {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
        </div>
      </div>
    </div>
  );
}
