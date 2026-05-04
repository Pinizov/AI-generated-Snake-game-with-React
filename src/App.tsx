import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { Terminal, Gamepad2, Wifi } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col overflow-x-hidden selection:bg-[#f0f]/30 selection:text-[#0ff] font-pixel text-xs">
      <div className="static-noise"></div>
      <div className="scanlines"></div>
      
      <div className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-8 flex flex-col relative z-10">
        
        {/* Header */}
        <header className="flex items-center gap-6 mb-8 pb-6 border-b-4 border-[#f0f] border-dashed screen-tear">
          <div className="bg-[#050505] p-3 border-4 border-[#0ff] shadow-[-4px_4px_0px_#f0f]">
            <Gamepad2 className="text-[#0ff]" size={48} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl text-[#0ff] drop-shadow-[4px_4px_0_#f0f] uppercase tracking-widest mt-2">
              Neon Grooves
            </h1>
            <div className="flex items-center gap-3 mt-4">
              <Wifi className="text-[#f0f] w-4 h-4 animate-ping" />
              <p className="text-[#0ff] tracking-widest text-[8px] md:text-[10px] uppercase">
                NEURO-LINK ESTABLISHED v1.0.4
              </p>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="flex flex-col xl:flex-row gap-10 items-start justify-center flex-1 w-full relative">
          
          {/* Left Sidebar: Controls & Music */}
          <div className="w-full xl:w-[450px] flex flex-col gap-10 shrink-0 order-2 xl:order-1 pt-4 xl:pt-8">
            
            {/* System Status Panel */}
            <div className="bg-[#050505] border-4 border-[#0ff] p-6 relative overflow-hidden group shadow-[8px_8px_0_#f0f]">
              <h3 className="text-[#f0f] mb-6 tracking-widest text-sm flex items-center gap-3 uppercase animate-pulse">
                <Terminal size={18} className="text-[#0ff]" /> SYSTEM DIAGNOSTICS
              </h3>
              <div className="space-y-4 text-[10px] md:text-xs text-[#0ff] uppercase leading-loose">
                <div className="flex justify-between border-b-2 border-[#f0f] border-dashed pb-2">
                  <span>SESSION ID</span>
                  <span className="text-white">#A947-XV2</span>
                </div>
                <div className="flex justify-between border-b-2 border-[#f0f] border-dashed pb-2">
                  <span>NETWORK UPLINK</span>
                  <span className="text-white glitch" data-text="STABLE">STABLE</span>
                </div>
                <div className="flex justify-between border-b-2 border-[#f0f] border-dashed pb-2">
                  <span>CORE TEMPS</span>
                  <span className="text-white">32°C / OPTIMAL</span>
                </div>
                <div className="flex justify-between border-b-2 border-[#f0f] border-dashed pb-2">
                  <span>GRAPHICS ENGINES</span>
                  <span className="text-white">SYNTHWAVE_V2</span>
                </div>
              </div>
            </div>

            {/* Music Deck */}
            <div className="flex flex-col gap-4 relative z-20">
                <h2 className="text-[#0ff] tracking-widest text-[10px] pl-1 flex items-center gap-2 uppercase drop-shadow-[2px_2px_0_#f0f]">
                  Playback Deck
                </h2>
                <MusicPlayer />
            </div>

          </div>

          {/* Center Game Board */}
          <div className="flex-1 flex justify-center items-center order-1 xl:order-2 w-full pt-4 xl:pt-10 z-20">
            <SnakeGame />
          </div>

        </div>
      </div>
      
    </div>
  );
}
