
import React, { useState, useMemo, useEffect } from 'react';
import { generateVisionImage } from '../services/gemini';
import { VisionBoardItem } from '../types';

const LOADING_STEPS = [
  "Analyzing your vision...",
  "Prompting the Gemini engine...",
  "Painting the canvas...",
  "Adding cinematic lighting...",
  "Finalizing textures...",
  "Preparing for display..."
];

export const VisionBoard: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<VisionBoardItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Cycle through loading messages for better UX
  useEffect(() => {
    let interval: number;
    if (isGenerating) {
      setLoadingStep(0);
      interval = window.setInterval(() => {
        setLoadingStep(prev => (prev + 1) % LOADING_STEPS.length);
      }, 2000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    try {
      const imageUrl = await generateVisionImage(prompt);
      const newItem: VisionBoardItem = {
        id: Date.now().toString(),
        prompt,
        imageUrl,
        timestamp: Date.now()
      };
      setItems(prev => [newItem, ...prev]);
      setPrompt('');
    } catch (error) {
      console.error(error);
      alert("Failed to generate image. Try again!");
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.prompt.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items, searchQuery]);

  return (
    <div className="space-y-8 py-12">
      <div className="max-w-2xl mx-auto text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          New Year, New Vision
        </h2>
        <p className="text-zinc-400">
          Visualize your 2025 goals. Type a dream or a resolution, and let Gemini 2.5 Flash Image generate your vision board.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
            placeholder="e.g. Scaling a mountain peak at sunrise..."
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800/50 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 min-w-[160px]"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Creating...
              </>
            ) : 'Generate Vision'}
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      {items.length > 0 && (
        <div className="max-w-md mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500 group-focus-within:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter your visions..."
            className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl pl-12 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Loading state placeholder with dynamic status */}
        {isGenerating && (
           <div className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-blue-500/50 aspect-video flex flex-col items-center justify-center p-6 space-y-4">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
              <div className="relative">
                <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="text-center space-y-1">
                <p className="text-indigo-400 font-bold text-xs uppercase tracking-widest animate-pulse">
                  {LOADING_STEPS[loadingStep]}
                </p>
                <p className="text-zinc-500 text-[10px] mono">Gemini 2.5 Flash Image active</p>
              </div>
              <style dangerouslySetInnerHTML={{ __html: `
                @keyframes shimmer {
                  100% { transform: translateX(100%); }
                }
              `}} />
           </div>
        )}

        {filteredItems.map((item) => (
          <div key={item.id} className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 aspect-video shadow-xl">
            <img 
              src={item.imageUrl} 
              alt={item.prompt} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-xs text-blue-400 font-bold mb-1 uppercase tracking-tighter">My 2025 Vision</p>
              <p className="text-sm font-medium italic text-zinc-100 line-clamp-2">"{item.prompt}"</p>
            </div>
          </div>
        ))}
        
        {/* No items at all state */}
        {items.length === 0 && !isGenerating && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-3xl text-zinc-500 space-y-3">
             <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
             </div>
             <div className="text-center">
               <p className="font-semibold text-zinc-400">Your vision board is waiting</p>
               <p className="text-sm opacity-60">Visualizing your goals makes them real.</p>
             </div>
          </div>
        )}

        {/* No filtered results state */}
        {items.length > 0 && filteredItems.length === 0 && !isGenerating && (
          <div className="col-span-full py-12 text-center text-zinc-500 bg-zinc-900/30 rounded-3xl border border-zinc-800 border-dashed">
            <p className="font-medium">No visions match your search: "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-blue-400 hover:text-blue-300 text-sm mt-3 font-bold inline-flex items-center gap-1 group"
            >
              Clear filter
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
