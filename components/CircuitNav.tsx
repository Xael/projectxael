import React, { useEffect, useState, useMemo } from 'react';
import { SectorType } from '../types';
import { Gamepad2, Headphones, BookOpen, Cpu, HelpCircle } from 'lucide-react';

interface CircuitNavProps {
  onNavigate: (sector: SectorType) => void;
  onSecretClick: () => void;
}

// --- Matrix Title Component (Kept as is) ---
const MatrixTitle = () => {
  const [glitchText, setGlitchText] = useState('PROJECT_XAEL');
  
  useEffect(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*';
    const target = 'PROJECT_XAEL';
    let iterations = 0;
    const interval = setInterval(() => {
      setGlitchText(prev => 
        target.split('').map((char, index) => {
          if (index < iterations) return target[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('')
      );
      if (iterations >= target.length) clearInterval(interval);
      iterations += 1/3; 
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-20 text-center pointer-events-none select-none p-8 bg-[#050505]/80 backdrop-blur-xl rounded-2xl border border-green-900/30 shadow-2xl">
      <div className="font-mono text-[10px] md:text-xs text-green-700/80 mb-1 tracking-widest animate-pulse">
        SYSTEM.ROOT(0x14F)
      </div>
      <h1 className="text-4xl md:text-6xl font-mono font-bold text-green-500 tracking-tighter" 
          style={{ textShadow: '0 0 15px rgba(34, 197, 94, 0.6)' }}>
        {glitchText}<span className="animate-[blink_1s_infinite]">_</span>
      </h1>
      <div className="font-mono text-[10px] md:text-xs text-green-700/80 mt-1 tracking-[0.5em] opacity-70">
        DIGITAL_ARCHIVE_V4
      </div>
    </div>
  );
};

// --- Random Path Generator ---
const generateCircuitPaths = (count: number) => {
  const paths = [];
  for (let i = 0; i < count; i++) {
    // Random start point (mostly near center 30-70%)
    const startX = 30 + Math.random() * 40;
    const startY = 30 + Math.random() * 40;
    
    // Random end point (edges)
    const endX = Math.random() < 0.5 ? Math.random() * 10 : 90 + Math.random() * 10;
    const endY = Math.random() < 0.5 ? Math.random() * 10 : 90 + Math.random() * 10;
    
    // Manhattan routing (Horizontal then Vertical or vice versa)
    const midX = Math.random() < 0.5 ? startX : endX;
    
    // Create path string
    const d = `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;
    paths.push({ d, id: `rand-${i}` });
  }
  return paths;
};

const CircuitNav: React.FC<CircuitNavProps> = ({ onNavigate, onSecretClick }) => {
  // Generate background noise paths once
  const backgroundPaths = useMemo(() => generateCircuitPaths(15), []);

  return (
    <div className="relative w-full h-full min-h-[600px] flex items-center justify-center overflow-hidden bg-[#050505]">
      
      <MatrixTitle />

      {/* Full Screen SVG Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="glow-trace">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* --- 1. BACKGROUND NOISE CIRCUITS --- */}
        {backgroundPaths.map((path, i) => (
          <g key={path.id}>
             {/* Faint base line */}
             <path d={path.d} className="stroke-green-900/10 fill-none stroke-[0.2]" />
             
             {/* Random Pulse - Reduced frequency by increasing gap in dasharray and duration */}
             <path d={path.d} className="stroke-green-500/40 fill-none stroke-[0.2]" 
                   strokeDasharray="2 1000"
                   filter="url(#glow-trace)">
               <animate 
                  attributeName="stroke-dashoffset" 
                  from="1000" 
                  to="-1000" 
                  dur={`${15 + Math.random() * 20}s`} 
                  repeatCount="indefinite" 
                  begin={`-${Math.random() * 20}s`}
               />
             </path>
          </g>
        ))}

        {/* --- 2. MAIN DATA HIGHWAYS (Connecting to Buttons) --- */}
        {/* Intentionally asymmetrical and 'techy' */}
        
        {/* Games Highway (Top Left) - Complex branching */}
        <g>
           <path id="trace-games" d="M 40 45 L 30 45 L 30 25 L 20 25 L 20 20" className="stroke-green-900/30 fill-none stroke-[0.5]" />
           <path id="trace-games-2" d="M 42 43 L 32 43 L 32 28 L 22 28" className="stroke-green-900/20 fill-none stroke-[0.3]" />
           
           {/* Pulse */}
           <path d="M 40 45 L 30 45 L 30 25 L 20 25 L 20 20" className="stroke-green-400 fill-none stroke-[0.8]" strokeDasharray="10 800" filter="url(#glow-trace)">
              <animate attributeName="stroke-dashoffset" from="810" to="-810" dur="12s" repeatCount="indefinite" />
           </path>
        </g>

        {/* Comics Highway (Top Right) - Stepped Bus */}
        <g>
           <path id="trace-comics" d="M 60 45 L 75 45 L 75 25 L 80 25 L 80 20" className="stroke-green-900/30 fill-none stroke-[0.5]" />
           <path d="M 60 48 L 72 48 L 72 30 L 82 30" className="stroke-green-900/20 fill-none stroke-[0.3]" />
           
           {/* Pulse (Slower) */}
           <path d="M 60 45 L 75 45 L 75 25 L 80 25 L 80 20" className="stroke-green-400 fill-none stroke-[0.8]" strokeDasharray="15 1200" filter="url(#glow-trace)">
              <animate attributeName="stroke-dashoffset" from="1215" to="-1215" dur="18s" repeatCount="indefinite" begin="-2s" />
           </path>
        </g>

        {/* Music Highway (Bottom Left) - Zig Zag */}
        <g>
           <path id="trace-music" d="M 40 55 L 40 70 L 25 70 L 25 80 L 20 80" className="stroke-green-900/30 fill-none stroke-[0.5]" />
           <path d="M 38 55 L 38 68 L 23 68 L 23 78" className="stroke-green-900/20 fill-none stroke-[0.3]" />
           
           {/* Pulse (Fast) */}
           <path d="M 40 55 L 40 70 L 25 70 L 25 80 L 20 80" className="stroke-green-400 fill-none stroke-[0.8]" strokeDasharray="5 600" filter="url(#glow-trace)">
              <animate attributeName="stroke-dashoffset" from="605" to="-605" dur="8s" repeatCount="indefinite" />
           </path>
        </g>

        {/* Apps Highway (Bottom Right) - Direct */}
        <g>
           <path id="trace-apps" d="M 60 55 L 60 85 L 80 85" className="stroke-green-900/30 fill-none stroke-[0.5]" />
           <path d="M 63 55 L 63 82 L 80 82" className="stroke-green-900/20 fill-none stroke-[0.3]" />
           <path d="M 57 55 L 57 88 L 80 88" className="stroke-green-900/20 fill-none stroke-[0.3]" />

           {/* Pulse */}
           <path d="M 60 55 L 60 85 L 80 85" className="stroke-green-400 fill-none stroke-[0.8]" strokeDasharray="20 1500" filter="url(#glow-trace)">
              <animate attributeName="stroke-dashoffset" from="1520" to="-1520" dur="20s" repeatCount="indefinite" begin="-1s" />
           </path>
        </g>

      </svg>

      {/* --- NODES (Buttons) --- */}
      {/* Updated to be completely invisible until hovered (opacity-0 group-hover:opacity-100) */}
      
      {/* GAMES NODE - Top Left */}
      <div className="absolute top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2 z-30 group cursor-pointer w-24 h-24 flex items-center justify-center" onClick={() => onNavigate(SectorType.GAMES)}>
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          {/* Hexagon Shape CSS */}
          <div className="w-20 h-20 bg-black/40 backdrop-blur-sm border border-green-900/50 flex items-center justify-center 
                          group-hover:border-green-400 group-hover:bg-green-900/20 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] 
                          transition-all duration-500 clip-path-hexagon">
             <Gamepad2 className="text-green-700 w-8 h-8 group-hover:text-green-400 group-hover:scale-110 transition-all duration-300" />
          </div>
          {/* Tech decoration lines around button */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-green-800 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-green-800 opacity-50 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="absolute top-full mt-2 w-32 -ml-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <div className="h-[1px] w-full bg-green-500/50 mb-1"></div>
           <span className="text-green-400 font-mono text-[10px] tracking-[0.2em] uppercase">Sector.01</span>
           <div className="text-white font-display font-bold text-sm tracking-wider">GAMES</div>
        </div>
      </div>

      {/* COMICS NODE - Top Right */}
      <div className="absolute top-[20%] left-[80%] -translate-x-1/2 -translate-y-1/2 z-30 group cursor-pointer w-24 h-24 flex items-center justify-center" onClick={() => onNavigate(SectorType.COMICS)}>
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="w-20 h-20 bg-black/40 backdrop-blur-sm border border-green-900/50 flex items-center justify-center 
                          group-hover:border-green-400 group-hover:bg-green-900/20 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] 
                          transition-all duration-500 rounded-lg rotate-45 group-hover:rotate-0">
             <BookOpen className="text-green-700 w-8 h-8 group-hover:text-green-400 -rotate-45 group-hover:rotate-0 transition-all duration-500" />
          </div>
        </div>
        <div className="absolute top-full mt-4 w-32 -ml-6 text-right opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <span className="text-green-400 font-mono text-[10px] tracking-[0.2em] uppercase">Sector.02</span>
           <div className="text-white font-display font-bold text-sm tracking-wider">COMICS</div>
        </div>
      </div>

      {/* MUSIC NODE - Bottom Left */}
      <div className="absolute top-[80%] left-[20%] -translate-x-1/2 -translate-y-1/2 z-30 group cursor-pointer w-24 h-24 flex items-center justify-center" onClick={() => onNavigate(SectorType.MUSIC)}>
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-700">
           <div className="w-24 h-24 rounded-full border border-dashed border-green-900/50 flex items-center justify-center animate-[spin_10s_linear_infinite] group-hover:border-green-400 group-hover:animate-none transition-colors"></div>
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-black/60 backdrop-blur-sm rounded-full border border-green-800 flex items-center justify-center group-hover:bg-green-900/30 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all">
                <Headphones className="text-green-700 w-6 h-6 group-hover:text-green-400 transition-colors" />
              </div>
           </div>
        </div>
        <div className="absolute bottom-full mb-2 w-32 -ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <span className="text-green-400 font-mono text-[10px] tracking-[0.2em] uppercase">Sector.03</span>
           <div className="text-white font-display font-bold text-sm tracking-wider">AUDIO</div>
        </div>
      </div>

      {/* APPS NODE - Bottom Right */}
      <div className="absolute top-[85%] left-[80%] -translate-x-1/2 -translate-y-1/2 z-30 group cursor-pointer w-24 h-24 flex items-center justify-center" onClick={() => onNavigate(SectorType.APPS)}>
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="w-20 h-20 bg-black/40 backdrop-blur-sm border border-green-900/50 flex items-center justify-center 
                          group-hover:border-green-400 group-hover:bg-green-900/20 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] 
                          transition-all duration-500">
             <Cpu className="text-green-700 w-8 h-8 group-hover:text-green-400 transition-colors" />
             {/* Corner markers */}
             <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-green-800 group-hover:border-green-400"></div>
             <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-green-800 group-hover:border-green-400"></div>
             <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-green-800 group-hover:border-green-400"></div>
             <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-green-800 group-hover:border-green-400"></div>
          </div>
        </div>
        <div className="absolute bottom-full mb-2 w-32 -ml-8 text-right opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <span className="text-green-400 font-mono text-[10px] tracking-[0.2em] uppercase">Sector.04</span>
           <div className="text-white font-display font-bold text-sm tracking-wider">APPS</div>
        </div>
      </div>

      {/* --- SECRET NODE (???) --- */}
      <div 
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer w-12 h-12 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-1000"
        onClick={onSecretClick}
      >
         <HelpCircle className="text-gray-800/30 w-6 h-6 group-hover:text-purple-500/50 transition-colors animate-pulse" />
      </div>

      <style>{`
        .clip-path-hexagon {
          clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
        }
      `}</style>
    </div>
  );
};

export default CircuitNav;