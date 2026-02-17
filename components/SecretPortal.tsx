import React, { useState } from 'react';
import { X, Facebook, Instagram, Youtube, User, Fingerprint, Activity, Globe } from 'lucide-react';

interface SecretPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SecretPortal: React.FC<SecretPortalProps> = ({ isOpen, onClose }) => {
  const [leaxMode, setLeaxMode] = useState(false);
  const [experience, setExperience] = useState('');
  const [generatedIdentity, setGeneratedIdentity] = useState<{name: string, avatar: string} | null>(null);

  const handleGenerateIdentity = () => {
    if (!experience.trim()) return;
    
    const prefixes = ['Silent', 'Cosmic', 'Urban', 'Digital', 'Lost', 'Found', 'Eternal'];
    const suffixes = ['Traveler', 'Observer', 'Glitch', 'Soul', 'Echo', 'Drifter', 'Keeper'];
    const name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]} #${Math.floor(Math.random() * 999)}`;
    
    setGeneratedIdentity({
      name,
      avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${name}`
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300">
      
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="w-full max-w-4xl bg-gray-900/80 border border-purple-500/30 rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.2)] flex flex-col md:flex-row h-[600px] relative z-10">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white z-20"
        >
          <X size={24} />
        </button>

        {/* Sidebar / Navigation */}
        <div className="w-full md:w-1/3 bg-black/60 border-r border-gray-800 p-8 flex flex-col justify-between">
           <div>
             <h2 className="text-2xl font-display font-bold text-white mb-2 tracking-wider">PROJECT <span className="text-purple-500">XAEL</span></h2>
             <p className="text-[10px] font-mono text-purple-400 mb-8">HIDDEN SECTOR // UNLOCKED</p>
             
             <div className="space-y-4">
                <button 
                  onClick={() => setLeaxMode(false)}
                  className={`w-full text-left p-4 rounded border transition-all ${!leaxMode ? 'bg-purple-900/20 border-purple-500 text-white' : 'border-gray-800 text-gray-500 hover:bg-gray-800'}`}
                >
                  <div className="flex items-center gap-3">
                    <Globe size={20} />
                    <span className="font-mono text-sm">SOCIAL_NET</span>
                  </div>
                </button>
                
                <button 
                  onClick={() => setLeaxMode(true)}
                  className={`w-full text-left p-4 rounded border transition-all ${leaxMode ? 'bg-purple-900/20 border-purple-500 text-white' : 'border-gray-800 text-gray-500 hover:bg-gray-800'}`}
                >
                  <div className="flex items-center gap-3">
                    <Fingerprint size={20} />
                    <div>
                      <span className="font-mono text-sm block font-bold">LEAX</span>
                      <span className="text-[10px] opacity-60">Life Events & Xperiences</span>
                    </div>
                  </div>
                </button>
             </div>
           </div>

           <div className="text-[10px] text-gray-600 font-mono">
             SESSION_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 md:p-12 overflow-y-auto relative">
           {!leaxMode ? (
             <div className="h-full flex flex-col justify-center items-center text-center animate-in slide-in-from-right duration-500">
                <h3 className="text-3xl font-bold text-white mb-8 font-display">CONNECT EXTERNAL</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-lg">
                   <a href="#" className="group p-6 bg-blue-900/10 border border-blue-900/30 hover:bg-blue-600 hover:border-blue-500 rounded-xl flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2">
                      <Facebook size={32} className="text-blue-500 group-hover:text-white" />
                      <span className="text-blue-200 group-hover:text-white font-mono text-sm">FACEBOOK</span>
                   </a>
                   
                   <a href="#" className="group p-6 bg-pink-900/10 border border-pink-900/30 hover:bg-pink-600 hover:border-pink-500 rounded-xl flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2">
                      <Instagram size={32} className="text-pink-500 group-hover:text-white" />
                      <span className="text-pink-200 group-hover:text-white font-mono text-sm">INSTAGRAM</span>
                   </a>
                   
                   <a href="#" className="group p-6 bg-red-900/10 border border-red-900/30 hover:bg-red-600 hover:border-red-500 rounded-xl flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2">
                      <Youtube size={32} className="text-red-500 group-hover:text-white" />
                      <span className="text-red-200 group-hover:text-white font-mono text-sm">YOUTUBE</span>
                   </a>
                </div>
             </div>
           ) : (
             <div className="h-full flex flex-col animate-in slide-in-from-bottom duration-500">
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 font-display mb-2">LEAX NETWORK</h3>
                  <p className="text-gray-400 text-sm font-mono max-w-md">
                    A decentralized space to archive pure human experience. Create an anonymous avatar bound only by your most impactful life event.
                  </p>
                </div>

                {!generatedIdentity ? (
                  <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
                     <label className="text-purple-400 font-mono text-xs mb-2 block">MAIN LIFE EXPERIENCE / MEMORY</label>
                     <textarea 
                       className="w-full bg-black/50 border border-purple-900/50 rounded-lg p-4 text-white text-sm focus:border-purple-500 outline-none h-32 mb-6 resize-none placeholder-gray-700"
                       placeholder="Describe a moment that defined you..."
                       value={experience}
                       onChange={(e) => setExperience(e.target.value)}
                     />
                     <button 
                       onClick={handleGenerateIdentity}
                       className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold font-mono rounded-lg transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2"
                     >
                       <Activity size={18} /> GENERATE ANONYMOUS ID
                     </button>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center">
                     <div className="w-32 h-32 rounded-full border-2 border-purple-500 p-1 mb-6 relative">
                        <div className="absolute inset-0 bg-purple-500 blur-xl opacity-20 rounded-full"></div>
                        <img src={generatedIdentity.avatar} alt="Avatar" className="w-full h-full rounded-full bg-black object-cover" />
                     </div>
                     <h4 className="text-2xl font-mono text-white mb-1">{generatedIdentity.name}</h4>
                     <span className="px-3 py-1 rounded-full bg-purple-900/30 text-purple-300 text-xs font-mono border border-purple-500/30 mb-8">
                       IDENTITY SECURED
                     </span>
                     
                     <div className="bg-black/40 p-6 rounded-xl border border-gray-800 max-w-md w-full relative">
                        <span className="absolute -top-3 left-4 bg-gray-900 px-2 text-[10px] text-gray-500 font-mono">ENCRYPTED MEMORY</span>
                        <p className="text-gray-300 italic text-center text-sm">"{experience}"</p>
                     </div>
                     
                     <button 
                       onClick={() => { setGeneratedIdentity(null); setExperience(''); }}
                       className="mt-8 text-xs text-gray-500 hover:text-white underline font-mono"
                     >
                       RESET IDENTITY
                     </button>
                  </div>
                )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default SecretPortal;