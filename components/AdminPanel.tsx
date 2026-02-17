import React, { useState, useRef } from 'react';
import { X, Lock, Plus, Upload, Save, Image as ImageIcon, FileCode, CheckCircle, AlertTriangle } from 'lucide-react';
import { SectorType, ProjectItem } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (sector: SectorType, item: ProjectItem) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, onAddItem }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Add Item Form State
  const [selectedSector, setSelectedSector] = useState<SectorType>(SectorType.GAMES);
  const [newItem, setNewItem] = useState<Partial<ProjectItem>>({
    title: '',
    description: '',
    year: new Date().getFullYear().toString(),
    tags: [],
    imageUrl: 'https://picsum.photos/600/400'
  });
  const [tagsInput, setTagsInput] = useState('');
  const [uploadStatus, setUploadStatus] = useState<string>('');

  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === '123') {
      setIsAuthenticated(true);
    } else {
      alert('Acesso negado. Credenciais inválidas.');
    }
  };

  const handleFileRead = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        setUploadStatus('Processing Image...');
        const base64 = await handleFileRead(file);
        setNewItem(prev => ({ ...prev, imageUrl: base64 }));
        setUploadStatus('Image Loaded');
      } catch (err) {
        setUploadStatus('Error loading image');
      }
    }
  };

  // Logic to handle "Content" upload (Mocking Game/App executable link or Music file)
  const handleContentUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        setUploadStatus('Processing Content...');
        // For real apps, we would upload to S3/Cloud storage. 
        // Here we use Base64 for the demo, but warn about size.
        if (file.size > 5000000) { // 5MB limit for demo
            alert('File too large for browser storage demo. Using placeholder link.');
            return;
        }
        const base64 = await handleFileRead(file);
        
        // Depending on sector, map to correct field
        if (selectedSector === SectorType.MUSIC) {
            // For music, we pretend it's a track
             setNewItem(prev => ({ 
                ...prev, 
                tracks: [{ title: file.name.replace(/\.[^/.]+$/, ""), duration: 'Unknown', url: base64 }] 
             }));
        } else if (selectedSector === SectorType.GAMES || selectedSector === SectorType.APPS) {
             setNewItem(prev => ({ ...prev, link: base64 })); // This might be an iframe source or download
        }
        setUploadStatus('Content Linked');
      } catch (err) {
        setUploadStatus('Error processing content');
      }
    }
  };

  const handleSave = () => {
    if (!newItem.title || !newItem.description) return alert('Preencha os campos obrigatórios.');
    
    // Process tags
    const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(t => t);

    const item: ProjectItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: newItem.title!,
      description: newItem.description!,
      year: newItem.year || new Date().getFullYear().toString(),
      tags: tagsArray.length > 0 ? tagsArray : ['UPLOADS'],
      imageUrl: newItem.imageUrl || 'https://picsum.photos/600/400',
      ...newItem
    } as ProjectItem;

    onAddItem(selectedSector, item);
    
    // Reset form
    setNewItem({
        title: '',
        description: '',
        year: new Date().getFullYear().toString(),
        tags: [],
        imageUrl: 'https://picsum.photos/600/400'
    });
    setTagsInput('');
    setUploadStatus('Item Saved to Local Storage');
    
    setTimeout(() => {
        onClose();
        setUploadStatus('');
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-green-900/50 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gray-900 p-4 flex justify-between items-center border-b border-gray-800">
           <div className="flex items-center gap-2 text-green-500 font-mono tracking-widest">
             <Lock size={16} />
             SYS.ROOT_ACCESS // ADMIN
           </div>
           <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors"><X size={20}/></button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto">
          {!isAuthenticated ? (
            <form onSubmit={handleLogin} className="flex flex-col gap-6 max-w-sm mx-auto mt-8">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-gray-900 rounded-full mx-auto flex items-center justify-center mb-4 border border-gray-700">
                    <Lock size={32} className="text-gray-500" />
                </div>
                <h2 className="text-xl text-white font-display tracking-widest">RESTRICTED ACCESS</h2>
                <p className="text-xs text-gray-500 font-mono mt-2">SECURE TERMINAL LOGIN REQUIRED</p>
              </div>
              <div className="space-y-3">
                <input 
                    type="text" 
                    placeholder="USERNAME" 
                    className="w-full bg-black border border-gray-800 p-3 text-green-500 font-mono text-center focus:border-green-500 outline-none rounded transition-colors placeholder-gray-800"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />
                <input 
                    type="password" 
                    placeholder="PASSWORD" 
                    className="w-full bg-black border border-gray-800 p-3 text-green-500 font-mono text-center focus:border-green-500 outline-none rounded transition-colors placeholder-gray-800"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="bg-green-900/30 hover:bg-green-900/50 text-green-400 p-3 rounded font-mono border border-green-800 transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                AUTHENTICATE
              </button>
              <div className="text-[10px] text-gray-600 font-mono text-center mt-4">
                  Default: admin / 123
              </div>
            </form>
          ) : (
            <div className="animate-fadeIn space-y-6">
               <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                  <h3 className="text-white font-mono flex items-center gap-2">
                    <Plus size={16} className="text-green-500" /> UPLOAD NEW ARTIFACT
                  </h3>
                  {uploadStatus && (
                      <span className="text-xs font-mono text-green-500 animate-pulse">{uploadStatus}</span>
                  )}
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Left Column: inputs */}
                 <div className="space-y-4">
                     <div>
                       <label className="block text-[10px] text-gray-500 mb-1 font-mono">TARGET SECTOR</label>
                       <select 
                          className="w-full bg-black border border-gray-700 text-white p-2 rounded font-mono text-sm focus:border-green-500 outline-none"
                          value={selectedSector}
                          onChange={(e) => setSelectedSector(e.target.value as SectorType)}
                       >
                         <option value={SectorType.GAMES}>GAMES (Interactive)</option>
                         <option value={SectorType.MUSIC}>MUSIC (Audio)</option>
                         <option value={SectorType.COMICS}>COMICS (Visual)</option>
                         <option value={SectorType.APPS}>APPS (Software)</option>
                       </select>
                     </div>
                     <div>
                       <label className="block text-[10px] text-gray-500 mb-1 font-mono">PROJECT TITLE</label>
                       <input 
                         type="text" 
                         className="w-full bg-black border border-gray-700 text-white p-2 rounded font-mono text-sm focus:border-green-500 outline-none"
                         value={newItem.title}
                         onChange={e => setNewItem({...newItem, title: e.target.value})}
                         placeholder="ex: Project Zero"
                       />
                     </div>
                     <div className="grid grid-cols-2 gap-2">
                        <div>
                           <label className="block text-[10px] text-gray-500 mb-1 font-mono">YEAR</label>
                           <input 
                             type="text" 
                             className="w-full bg-black border border-gray-700 text-white p-2 rounded font-mono text-sm focus:border-green-500 outline-none"
                             value={newItem.year}
                             onChange={e => setNewItem({...newItem, year: e.target.value})}
                           />
                        </div>
                        <div>
                           <label className="block text-[10px] text-gray-500 mb-1 font-mono">TAGS (Comma separated)</label>
                           <input 
                             type="text" 
                             className="w-full bg-black border border-gray-700 text-white p-2 rounded font-mono text-sm focus:border-green-500 outline-none"
                             value={tagsInput}
                             onChange={e => setTagsInput(e.target.value)}
                             placeholder="Unity, Sci-Fi..."
                           />
                        </div>
                     </div>
                     <div>
                       <label className="block text-[10px] text-gray-500 mb-1 font-mono">DESCRIPTION</label>
                       <textarea 
                         className="w-full bg-black border border-gray-700 text-white p-2 rounded font-mono text-sm h-24 focus:border-green-500 outline-none resize-none"
                         value={newItem.description}
                         onChange={e => setNewItem({...newItem, description: e.target.value})}
                       />
                     </div>
                 </div>

                 {/* Right Column: Uploads */}
                 <div className="space-y-4">
                    {/* Image Upload Area */}
                    <div>
                        <label className="block text-[10px] text-gray-500 mb-1 font-mono">COVER IMAGE</label>
                        <div 
                           className="w-full h-32 border border-dashed border-gray-700 rounded bg-black/50 hover:bg-gray-900 transition-colors flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group"
                           onClick={() => imageInputRef.current?.click()}
                        >
                            {newItem.imageUrl && !newItem.imageUrl.includes('picsum') ? (
                                <img src={newItem.imageUrl} alt="Preview" className="w-full h-full object-cover opacity-50 group-hover:opacity-30" />
                            ) : (
                                <div className="text-gray-600 flex flex-col items-center">
                                    <ImageIcon size={24} className="mb-2" />
                                    <span className="text-xs font-mono">CLICK TO UPLOAD COVER</span>
                                </div>
                            )}
                            <input 
                               type="file" 
                               ref={imageInputRef} 
                               className="hidden" 
                               accept="image/*"
                               onChange={handleImageUpload}
                            />
                        </div>
                    </div>

                    {/* Content Upload Area */}
                    <div>
                        <label className="block text-[10px] text-gray-500 mb-1 font-mono">
                            {selectedSector === SectorType.MUSIC ? 'AUDIO FILE (MP3/WAV)' : 'GAME/APP FILE OR LINK'}
                        </label>
                        <div className="flex gap-2">
                             <div 
                                className="flex-1 h-20 border border-dashed border-gray-700 rounded bg-black/50 hover:bg-gray-900 transition-colors flex flex-col items-center justify-center cursor-pointer"
                                onClick={() => fileInputRef.current?.click()}
                             >
                                <FileCode size={20} className="text-gray-600 mb-1" />
                                <span className="text-[10px] text-gray-500 font-mono">UPLOAD FILE</span>
                             </div>
                             {/* Optional: Input for direct link */}
                             <div className="flex-1 flex flex-col justify-end">
                                <input 
                                    type="text" 
                                    placeholder="OR PASTE URL" 
                                    className="w-full bg-black border border-gray-700 text-white p-2 rounded font-mono text-xs focus:border-green-500 outline-none"
                                    onChange={(e) => setNewItem(prev => ({...prev, link: e.target.value}))}
                                />
                             </div>
                        </div>
                        <input 
                           type="file" 
                           ref={fileInputRef} 
                           className="hidden" 
                           accept={selectedSector === SectorType.MUSIC ? "audio/*" : "*/*"}
                           onChange={handleContentUpload}
                        />
                    </div>

                    <div className="bg-yellow-900/10 border border-yellow-900/30 p-3 rounded flex gap-2 items-start mt-4">
                        <AlertTriangle size={14} className="text-yellow-600 mt-0.5" />
                        <p className="text-[10px] text-yellow-600/80 font-mono leading-tight">
                            Note: Files are stored in Browser LocalStorage for this demo. Large files (>5MB) may fail. For production, connect a real backend.
                        </p>
                    </div>
                 </div>
               </div>
                 
               <div className="flex gap-4 pt-4 border-t border-gray-800">
                 <button onClick={onClose} className="flex-1 bg-transparent border border-gray-700 text-gray-400 p-3 rounded font-mono text-sm hover:bg-gray-800 transition-colors">
                   CANCEL
                 </button>
                 <button onClick={handleSave} className="flex-[2] bg-green-600 hover:bg-green-500 text-black font-bold p-3 rounded font-mono text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                   <Save size={16} /> INITIALIZE DATA SEQUENCE
                 </button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;