import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Headphones, 
  BookOpen, 
  Cpu, 
  ArrowLeft, 
  Terminal,
  ExternalLink,
  ChevronRight,
  Database,
  Lock
} from 'lucide-react';
import { SectorType, ProjectItem } from './types';
import { GAMES_DATA, MUSIC_DATA, COMICS_DATA, APPS_DATA } from './constants';
import TerminalChat from './components/TerminalChat';
import GlitchText from './components/GlitchText';
import CircuitNav from './components/CircuitNav';
import { MusicPlayer, ComicReader, AppModal } from './components/MediaViewers';
import AdminPanel from './components/AdminPanel';
import SecretPortal from './components/SecretPortal';

// --- Sector Card (Updated: Fixed animation visibility issue) ---

const SectorCard: React.FC<{ 
  item: ProjectItem; 
  color: string; 
  delay: number;
  onClick: () => void;
}> = ({ item, color, delay, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative group bg-gray-900/90 border border-gray-700 overflow-hidden rounded-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(${color},0.3)] cursor-pointer`}
      style={{ 
        animation: `fadeIn 0.5s ease-out forwards`,
        animationDelay: `${delay}ms`,
        opacity: 0 // Starts hidden, handled by animation
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Image Section */}
      <div className="h-48 overflow-hidden relative border-b border-gray-800 bg-gray-800">
        <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-60 transition-opacity`} />
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110 grayscale-0' : 'scale-100 grayscale'}`} 
            onError={(e) => {
              // Fallback if image fails
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
           <div className="w-full h-full flex items-center justify-center text-gray-700 font-mono text-xs">NO VISUAL DATA</div>
        )}
        <div className="absolute top-2 right-2 z-20 bg-black/80 px-2 py-1 text-[10px] font-mono border border-gray-600 text-gray-300">
          YEAR // {item.year}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 relative z-20">
        <h3 className={`text-2xl font-display font-bold mb-2 uppercase tracking-wide transition-colors duration-300`} style={{ color: `rgb(${color})` }}>
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm font-mono mb-4 h-12 overflow-hidden line-clamp-2">
          {item.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {item.tags.map(tag => (
            <span key={tag} className="text-[10px] uppercase px-2 py-0.5 border border-gray-600 rounded-sm text-gray-500">
              {tag}
            </span>
          ))}
        </div>

        {/* Action Button - Fully visible by default now */}
        <button 
          className="w-full py-2 font-mono text-xs uppercase tracking-widest border transition-all duration-300 flex items-center justify-center gap-2 bg-transparent hover:bg-[rgba(255,255,255,0.05)]"
          style={{ 
            borderColor: `rgb(${color})`, 
            color: `rgb(${color})`,
            boxShadow: isHovered ? `0 0 15px rgba(${color},0.25)` : 'none'
          }}
        >
          Access Data <ExternalLink size={12} />
        </button>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gray-800">
         <div 
           className="h-full transition-all duration-500 ease-out" 
           style={{ backgroundColor: `rgb(${color})`, width: isHovered ? '100%' : '30%' }} 
         />
      </div>
    </div>
  );
};

// --- Main Component ---

export default function App() {
  const [currentSector, setCurrentSector] = useState<SectorType>(SectorType.HUB);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [bootSequence, setBootSequence] = useState(true);
  
  // Secret State
  const [isSecretUnlocked, setIsSecretUnlocked] = useState(false);
  const [isSecretPortalOpen, setIsSecretPortalOpen] = useState(false);

  // Data State
  const [games, setGames] = useState<ProjectItem[]>([]);
  const [music, setMusic] = useState<ProjectItem[]>([]);
  const [comics, setComics] = useState<ProjectItem[]>([]);
  const [apps, setApps] = useState<ProjectItem[]>([]);

  // Active Viewing Item
  const [selectedItem, setSelectedItem] = useState<ProjectItem | null>(null);

  // Load Data from LocalStorage or Constants
  useEffect(() => {
    const loadData = () => {
      const storedGames = localStorage.getItem('XAEL_GAMES');
      const storedMusic = localStorage.getItem('XAEL_MUSIC');
      const storedComics = localStorage.getItem('XAEL_COMICS');
      const storedApps = localStorage.getItem('XAEL_APPS');

      setGames(storedGames ? JSON.parse(storedGames) : GAMES_DATA);
      setMusic(storedMusic ? JSON.parse(storedMusic) : MUSIC_DATA);
      setComics(storedComics ? JSON.parse(storedComics) : COMICS_DATA);
      setApps(storedApps ? JSON.parse(storedApps) : APPS_DATA);
    };

    loadData();
    const timer = setTimeout(() => setBootSequence(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddItem = (sector: SectorType, item: ProjectItem) => {
    let updatedList: ProjectItem[] = [];
    let storageKey = '';

    switch (sector) {
      case SectorType.GAMES:
        updatedList = [...games, item];
        storageKey = 'XAEL_GAMES';
        setGames(updatedList);
        break;
      case SectorType.MUSIC:
        updatedList = [...music, item];
        storageKey = 'XAEL_MUSIC';
        setMusic(updatedList);
        break;
      case SectorType.COMICS:
        updatedList = [...comics, item];
        storageKey = 'XAEL_COMICS';
        setComics(updatedList);
        break;
      case SectorType.APPS:
        updatedList = [...apps, item];
        storageKey = 'XAEL_APPS';
        setApps(updatedList);
        break;
    }

    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(updatedList));
    }
  };

  const handleSecretClick = () => {
    if (isSecretUnlocked) {
      setIsSecretPortalOpen(true);
    } else {
      alert("ACESSO NÃO AUTORIZADO: Nódulo criptografado. Consulte o terminal.");
    }
  };

  const getSectorConfig = (sector: SectorType) => {
    switch (sector) {
      case SectorType.GAMES:
        return { 
          title: 'Sector // ARCADE', 
          subtitle: 'Interactive Entertainment Modules', 
          color: '34, 197, 94', // Green
          data: games,
          icon: <Gamepad2 size={24} />,
          viewType: 'GAME'
        };
      case SectorType.MUSIC:
        return { 
          title: 'Sector // SONIC', 
          subtitle: 'Auditory Experiences & Waveforms', 
          color: '236, 72, 153', // Pink
          data: music,
          icon: <Headphones size={24} />,
          viewType: 'MUSIC'
        };
      case SectorType.COMICS:
        return { 
          title: 'Sector // VISUAL', 
          subtitle: 'Graphic Narratives & Archives', 
          color: '234, 179, 8', // Yellow
          data: comics,
          icon: <BookOpen size={24} />,
          viewType: 'COMIC'
        };
      case SectorType.APPS:
        return { 
          title: 'Sector // SYSTEM', 
          subtitle: 'Development Tools & Software', 
          color: '56, 189, 248', // Cyan
          data: apps,
          icon: <Cpu size={24} />,
          viewType: 'APP'
        };
      default:
        return null;
    }
  };

  const activeConfig = getSectorConfig(currentSector);

  // --- Boot Screen ---
  if (bootSequence) {
    return (
      <div className="h-screen w-screen bg-black flex flex-col items-center justify-center font-mono text-green-500 z-50">
        <div className="w-64 mb-4">
           <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
             <div className="h-full bg-green-600 animate-[widthGrow_1.5s_ease-out_forwards]" style={{width: '0%'}}></div>
           </div>
           <style>{`@keyframes widthGrow { to { width: 100%; } }`}</style>
        </div>
        <div className="text-xs space-y-1">
          <p className="animate-[pulse_0.2s_infinite]">INITIALIZING PROJECT XAEL...</p>
          <p className="opacity-70">LOADING NEURAL PATHWAYS... OK</p>
          <p className="opacity-30">WELCOME USER.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 selection:bg-green-500/30 selection:text-green-100 relative overflow-hidden">
      
      {/* Global Styles for Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none" 
           style={{
             backgroundImage: `linear-gradient(rgba(10, 30, 10, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(10, 30, 10, 0.4) 1px, transparent 1px)`,
             backgroundSize: '40px 40px',
             opacity: 0.2
           }}>
      </div>
      
      {/* Radial Gradient overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)]" />

      {/* Main Layout */}
      <div className="relative z-10 flex flex-col h-screen">
        
        {/* Header */}
        <header className="h-16 border-b border-gray-800 bg-black/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
           <div 
             className="flex items-center gap-3 cursor-pointer group"
             onClick={() => {
                setCurrentSector(SectorType.HUB);
                setSelectedItem(null);
             }}
           >
             <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e] group-hover:animate-pulse"></div>
             <span className="font-display font-bold text-lg tracking-wider text-white">PROJECT <span className="text-green-500">XAEL</span></span>
           </div>

           <div className="flex items-center gap-6">
             <div className="hidden md:flex items-center gap-4 text-[10px] font-mono text-gray-500">
               <span>SYS.STATUS: ONLINE</span>
               <span>VER: 4.1.2</span>
             </div>
             <button 
               onClick={() => setIsChatOpen(true)}
               className="flex items-center gap-2 px-4 py-1.5 border border-green-500/30 rounded-full text-green-400 text-xs font-mono hover:bg-green-900/20 hover:border-green-400 transition-all shadow-[0_0_10px_rgba(34,197,94,0.1)] hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]"
             >
               <Terminal size={14} />
               <span>OPEN BOT</span>
             </button>
           </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto relative scroll-smooth p-6 md:p-12">
          
          {/* Breadcrumbs */}
          <div className="absolute top-4 left-6 md:left-12 flex items-center gap-2 text-xs font-mono text-gray-500 mb-8 opacity-60 pointer-events-none">
             <Database size={12} />
             <span>ROOT</span>
             <ChevronRight size={12} />
             <span className={currentSector === SectorType.HUB ? 'text-green-500' : ''}>XAEL_HUB</span>
             {currentSector !== SectorType.HUB && (
               <>
                 <ChevronRight size={12} />
                 <span className="text-green-500 animate-pulse">{currentSector}</span>
               </>
             )}
          </div>

          {currentSector === SectorType.HUB ? (
            <CircuitNav 
              onNavigate={setCurrentSector} 
              onSecretClick={handleSecretClick}
            />
          ) : (
            <div className="max-w-7xl mx-auto mt-12">
              {/* Sector Header */}
              <div className="mb-12 border-b border-gray-800 pb-6 flex items-end justify-between animate-[fadeIn_0.5s_ease-out_forwards]">
                <div>
                  <div className="flex items-center gap-3 mb-2" style={{ color: `rgb(${activeConfig?.color})` }}>
                    {activeConfig?.icon}
                    <span className="font-mono text-sm tracking-widest uppercase">Restricted Area Access Granted</span>
                  </div>
                  <GlitchText 
                    text={activeConfig?.title || ''} 
                    tag="h1" 
                    className="text-4xl md:text-6xl font-display font-black text-white mb-2" 
                  />
                  <p className="text-gray-400 font-mono text-sm md:text-base max-w-lg">
                    {activeConfig?.subtitle}
                  </p>
                </div>
                
                <button 
                  onClick={() => setCurrentSector(SectorType.HUB)}
                  className="hidden md:flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-mono uppercase tracking-widest group"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                  Return to Hub
                </button>
              </div>

              {/* Grid Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
                {activeConfig?.data && activeConfig.data.length > 0 ? (
                  activeConfig.data.map((item, index) => (
                    <SectorCard 
                      key={item.id} 
                      item={item} 
                      color={activeConfig.color}
                      delay={index * 100}
                      onClick={() => setSelectedItem(item)}
                    />
                  ))
                ) : (
                  <div className="col-span-full h-64 flex flex-col items-center justify-center border border-dashed border-gray-800 rounded-lg">
                     <div className="text-gray-600 mb-2 font-mono">NO DATA ARTIFACTS FOUND</div>
                     <button onClick={() => setIsAdminOpen(true)} className="text-xs text-green-500 hover:underline">
                        UPLOAD VIA ADMIN TERMINAL
                     </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
        
        {/* Footer / Admin Trigger (Made more visible) */}
        <div className="absolute bottom-4 right-4 z-40">
           <button 
             onClick={() => setIsAdminOpen(true)} 
             className="p-3 text-gray-600 hover:text-green-400 border border-transparent hover:border-green-900 bg-black/20 hover:bg-black/80 backdrop-blur rounded-full transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(34,197,94,0.3)] group"
             title="Admin Access"
           >
             <Lock size={16} className="group-hover:scale-110 transition-transform" />
           </button>
        </div>

        {/* Mobile Return Button */}
        {currentSector !== SectorType.HUB && (
          <button 
            onClick={() => setCurrentSector(SectorType.HUB)}
            className="md:hidden fixed bottom-6 left-6 p-4 bg-black/80 border border-gray-700 rounded-full backdrop-blur text-white shadow-lg z-40"
          >
            <ArrowLeft size={20} />
          </button>
        )}

      </div>

      {/* Overlays / Modals */}
      <TerminalChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        onOpenAdmin={() => {
           setIsChatOpen(false);
           setIsAdminOpen(true);
        }}
        onUnlockSecret={() => setIsSecretUnlocked(true)}
      />
      
      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        onAddItem={handleAddItem}
      />
      
      <SecretPortal 
        isOpen={isSecretPortalOpen}
        onClose={() => setIsSecretPortalOpen(false)}
      />

      {/* Content Viewers */}
      {selectedItem && activeConfig?.viewType === 'MUSIC' && (
        <MusicPlayer item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
      
      {selectedItem && activeConfig?.viewType === 'COMIC' && (
        <ComicReader item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
      
      {selectedItem && (activeConfig?.viewType === 'GAME' || activeConfig?.viewType === 'APP') && (
        <AppModal 
          item={selectedItem} 
          type={activeConfig.viewType as 'GAME' | 'APP'} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
      
    </div>
  );
}