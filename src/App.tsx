import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { CHARACTERS, DOJO_INFO, RULES, SCHEDULE, PROHIBITED_ACTS } from "./data";

const BASE_IMAGE_URL = "https://pub-64e3425437ae434fb4f029bba3d5df79.r2.dev";

export default function App() {
  const [activeCharacterId, setActiveCharacterId] = useState<string>(CHARACTERS[0].id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(0);

  const activeCharacter = CHARACTERS.find(c => c.id === activeCharacterId) || CHARACTERS[0];

  const handleCharacterClick = (id: string) => {
    setActiveCharacterId(id);
    setSelectedPreviewIndex(0);
  };

  const handleCenterImageClick = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-4 md:p-8 flex flex-col font-sans">
      {/* Header Section */}
      <header className="flex justify-between items-end mb-6 border-b border-neutral-800 pb-4">
        <div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-red-500 uppercase">
            {DOJO_INFO.name}
          </h1>
          <p className="text-neutral-500 text-xs md:text-sm font-medium tracking-widest uppercase">
            {DOJO_INFO.subtitle}
          </p>
        </div>
        <div className="text-right hidden sm:block">
          <span className="text-xs bg-red-600 text-white px-2 py-1 font-bold rounded">
            ENTRY GRANTED
          </span>
          <p className="text-[10px] text-neutral-500 mt-1 uppercase">Location: Classified</p>
        </div>
      </header>

      {/* Intro Description */}
      <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-4xl mb-6">
        {DOJO_INFO.description}
      </p>

      {/* Main Bento Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-grow auto-rows-auto">
        
        {/* DOJO RULES & PROHIBITED */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex flex-col flex-grow">
            <h2 className="text-red-500 font-bold text-xs mb-4 uppercase tracking-wider">
              // DOJO PROTOCOLS
            </h2>
            <div className="space-y-5">
              {RULES.map((rule, idx) => (
                <div key={idx}>
                  <h3 className="text-white font-bold text-sm mb-1 flex items-center gap-2">
                    <span className="text-red-500 text-xs">{(idx + 1).toString().padStart(2, '0')}.</span>
                    {rule.title}
                  </h3>
                  <p className="text-neutral-400 text-[11px] leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PROHIBITED CARD */}
          <div className="bg-red-950/20 border border-red-900/50 rounded-2xl p-5">
            <h2 className="text-red-500 font-bold text-xs mb-3 uppercase">WARNING: NO-GO</h2>
            <ul className="text-[11px] text-red-200 leading-tight space-y-2 list-disc pl-4">
              {PROHIBITED_ACTS.map((act, idx) => (
                <li key={idx}>{act}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* MAIN VISUAL / DOJO MASTER / SELECTED WAIFU */}
        <div className="lg:col-span-5 relative overflow-hidden bg-neutral-900 border border-neutral-800 rounded-2xl min-h-[400px] lg:min-h-0 flex flex-col group cursor-pointer" onClick={handleCenterImageClick}>
          <img
            key={activeCharacter.id}
            src={activeCharacter.imageUrl}
            alt={activeCharacter.name}
            className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 directly-to-transparent pointer-events-none" />
          
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <span className="bg-black/80 text-white px-4 py-2 rounded-full font-mono text-xs tracking-widest border border-neutral-700">CLICK TO VIEW GALLERY</span>
          </div>

          <div className="absolute top-4 right-4 text-right z-10 pointer-events-none">
            <div className="text-[10px] border border-neutral-600 px-2 py-1 rounded bg-black/50 text-neutral-300 font-mono mb-1 inline-block">
              EXP: {activeCharacter.experience}
            </div>
            <br />
            <div className="text-[10px] border border-neutral-600 px-2 py-1 rounded bg-black/50 text-neutral-300 font-mono inline-block">
              {activeCharacter.style}
            </div>
          </div>

          <div className="relative mt-auto p-6 z-10 pointer-events-none">
            <p className="text-red-500 text-xs font-bold uppercase mb-1 tracking-widest text-shadow">
              {activeCharacter.role === "관장" ? "Head Instructor" : "Member"}
            </p>
            <h2 className="text-4xl font-black italic text-white mb-4 drop-shadow-md">
              {activeCharacter.name} <span className="text-2xl text-neutral-400 not-italic drop-shadow-none">({activeCharacter.age})</span>
            </h2>
            
            <div className="space-y-4">
              <p className="text-neutral-300 text-sm italic border-l-4 border-red-500 pl-4 py-1 leading-relaxed bg-black/30 rounded-r-lg">
                "{activeCharacter.quote}"
              </p>
              <div className="flex gap-2">
                {activeCharacter.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] bg-neutral-800 border border-neutral-700 px-2 py-1 rounded text-neutral-300 uppercase">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CHARACTER ROSTER */}
        <div className="lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex flex-col">
          <h2 className="text-neutral-400 font-bold text-xs mb-4 uppercase tracking-wider">
            // ACTIVE ROSTER
          </h2>
          <div className="flex flex-col gap-3 flex-grow overflow-y-auto pr-2 custom-scrollbar">
            {CHARACTERS.map((member) => (
              <div 
                key={member.id} 
                onClick={() => handleCharacterClick(member.id)}
                className={`flex gap-4 p-3 rounded-xl border transition cursor-pointer ${
                  activeCharacterId === member.id 
                    ? 'bg-neutral-800 border-red-500/50' 
                    : 'bg-neutral-800/40 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-neutral-800 border border-neutral-700 group">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      activeCharacterId === member.id ? 'grayscale-0 opacity-100' : 'grayscale opacity-70 group-hover:opacity-100'
                    }`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="flex-grow flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-1">
                    <p className={`text-sm font-bold ${activeCharacterId === member.id ? 'text-white' : 'text-neutral-300'}`}>
                      {member.name} <span className="text-neutral-500 font-normal">({member.age})</span>
                    </p>
                    <span className="text-[9px] px-1.5 py-0.5 bg-neutral-900 text-red-400/80 rounded uppercase font-mono border border-neutral-800">
                      {member.role}
                    </span>
                  </div>
                  <p className={`text-[11px] font-medium truncate mb-1 ${activeCharacterId === member.id ? 'text-red-400' : 'text-neutral-500'}`}>
                    {member.style}
                  </p>
                  <p className="text-[10px] text-neutral-600 line-clamp-1 italic">
                    {member.tendency}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-neutral-800 text-center">
            <p className="text-[10px] text-neutral-600 uppercase font-mono tracking-widest">
              Select member to view profile
            </p>
          </div>
        </div>

      </main>

      {/* Footer Ticker */}
      <div className="mt-6 overflow-hidden bg-neutral-900 border border-neutral-800 rounded-full h-10 flex items-center px-6 whitespace-nowrap relative shrink-0">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-ticker {
            display: inline-block;
            white-space: nowrap;
            animation: ticker 40s linear infinite;
          }
        `}} />
        <div className="animate-ticker flex">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-8 text-[11px] font-bold tracking-widest text-neutral-500 uppercase items-center pr-8">
              {SCHEDULE.map((item, idx) => (
                <span key={idx} className={item.includes("휴식") || item.includes("섹스타임") ? "text-red-500" : ""}>
                  {(idx + 1).toString().padStart(2, '0')} {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Image Gallery Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsModalOpen(false)} />
            
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative z-10 w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col md:flex-row h-[80vh]"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Main Expanded Image */}
              <div className="flex-1 bg-black relative flex items-center justify-center">
                 <img
                  src={`${BASE_IMAGE_URL}/${activeCharacter.id}/${activeCharacter.previewImages[selectedPreviewIndex]}.jpg`}
                  alt={activeCharacter.name}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      const fallback = document.createElement('div');
                      fallback.className = 'text-neutral-500 font-mono text-sm';
                      fallback.innerText = 'IMAGE NOT FOUND';
                      target.parentElement.appendChild(fallback);
                    }
                  }}
                />
              </div>

              {/* Sidebar with Thumbnails & Info */}
              <div className="w-full md:w-80 bg-neutral-950 p-6 flex flex-col border-l border-neutral-800">
                <div className="mb-6">
                  <h3 className="text-2xl font-black italic text-white flex items-baseline gap-2">
                    {activeCharacter.name}
                    <span className="text-sm text-neutral-500 not-italic">({activeCharacter.age})</span>
                  </h3>
                  <p className="text-red-500 text-xs font-bold uppercase mt-1">
                    {activeCharacter.role}
                  </p>
                </div>

                <div className="flex-grow">
                  <h4 className="text-xs text-neutral-500 font-bold uppercase mb-3">// GALLERY</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {activeCharacter.previewImages.map((imgNum, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedPreviewIndex(idx)}
                        className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
                          selectedPreviewIndex === idx ? 'border-red-500' : 'border-transparent opacity-50 hover:opacity-100 hover:border-neutral-700'
                        }`}
                      >
                        <img 
                          src={`${BASE_IMAGE_URL}/${activeCharacter.id}/${imgNum}.jpg`}
                          className="absolute inset-0 w-full h-full object-cover"
                          alt={`Preview ${idx + 1}`}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.parentElement?.classList.add('bg-neutral-800');
                            target.style.display = 'none';
                          }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 p-4 bg-neutral-900 rounded-xl border border-neutral-800">
                   <p className="text-[11px] text-neutral-400 italic">
                     "{activeCharacter.quote}"
                   </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

