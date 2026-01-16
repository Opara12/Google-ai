
import React, { useState } from 'react';
import { PROJECTS, TECH_STACK } from './constants';
import { AIGuide } from './components/AIGuide';
import { VisionBoard } from './components/VisionBoard';

const App: React.FC = () => {
  const handlePythonClick = () => {
    window.open('https://www.python.org', '_blank');
  };

  const scrollToTech = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('tech')?.scrollIntoView({ behavior: 'smooth' });
  };

  const [activeFile, setActiveFile] = useState<keyof typeof FILES>('App.tsx');

  const FILES = {
    'App.tsx': `import React, { useState } from 'react';
import { PROJECTS, TECH_STACK } from './constants';
import { AIGuide } from './components/AIGuide';
import { VisionBoard } from './components/VisionBoard';

const App: React.FC = () => {
  const handlePythonClick = () => {
    window.open('https://www.python.org', '_blank');
  };

  const scrollToTech = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('tech')?.scrollIntoView({ behavior: 'smooth' });
  };

  const [activeFile, setActiveFile] = useState('App.tsx');

  // Interactive Code Explorer Content
  const FILES = {
    'App.tsx': '... (this file)',
    'gemini.ts': '... (AI logic)',
    'VisionBoard.tsx': '... (Image generation)',
    'AIGuide.tsx': '... (Chat bot)'
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">D</div>
            <span className="font-bold tracking-tight text-xl">David.ai</span>
          </div>
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#tech" className="hover:text-white transition-colors">Tech Stack</a>
            <a href="#vision" className="hover:text-white transition-colors">Vision 2025</a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 space-y-32 pb-32">
        {/* Hero, Portfolio, Vision Board, etc... */}
        {/* See github for full source code */}
      </main>
    </div>
  );
};

export default App;`,
    'gemini.ts': `import { GoogleGenAI, Type } from "@google/genai";
import { Message } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (prompt: string, history: Message[] = []) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Format history for the SDK
  const formattedHistory = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }]
  }));

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are the AI version of David, a Frontend Developer, Python Developer, and AI Engineer with 3 years of experience. You are helping visitors explore David's portfolio. You are knowledgeable about modern React patterns, Python backend services, TypeScript, UI/UX design, and building AI-driven user experiences. Keep responses helpful, professional, and visually insightful.",
      history: formattedHistory,
    },
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};

export const generateVisionImage = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: \`A vibrant, high-quality cinematic vision board image representing: \${prompt}. Cinematic lighting, 8k resolution.\` }],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return \`data:image/png;base64,\${part.inlineData.data}\`;
    }
  }
  throw new Error("No image data received");
};`,
    'VisionBoard.tsx': `import React, { useState, useMemo, useEffect } from 'react';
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
              <style dangerouslySetInnerHTML={{ __html: \`
                @keyframes shimmer {
                  100% { transform: translateX(100%); }
                }
              \`}} />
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
};`,
    'AIGuide.tsx': `import React, { useState, useRef, useEffect, useMemo } from 'react';
import { getGeminiResponse } from '../services/gemini';
import { Message, ChatSession } from '../types';

const STORAGE_KEY = 'david_ai_portfolio_chats';

export const AIGuide: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hey! I'm David's AI assistant. Ask me anything about his Frontend development journey, AI projects, or the modern web stacks he uses!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync current messages to sessions state
  useEffect(() => {
    if (currentSessionId) {
      setSessions(prev => prev.map(s => 
        s.id === currentSessionId ? { ...s, messages } : s
      ));
    }
  }, [messages, currentSessionId]);

  // Persist sessions to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const startNewChat = () => {
    setCurrentSessionId(null);
    setMessages([
      { role: 'model', text: "New session started! What would you like to know about David's work?" }
    ]);
    setShowHistory(false);
  };

  const loadSession = (session: ChatSession) => {
    setCurrentSessionId(session.id);
    setMessages(session.messages);
    setShowHistory(false);
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      startNewChat();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', text: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    // If it's a new chat, initialize a session
    let sessionId = currentSessionId;
    if (!sessionId) {
      sessionId = Date.now().toString();
      const newSession: ChatSession = {
        id: sessionId,
        title: userMsg.slice(0, 30) + (userMsg.length > 30 ? '...' : ''),
        messages: newMessages,
        createdAt: Date.now()
      };
      setSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(sessionId);
    }

    try {
      const response = await getGeminiResponse(userMsg, messages);
      const aiResponse: Message = { role: 'model', text: response || "I'm having trouble thinking right now. Try again?" };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Error connecting to my brain. Check your API key!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[550px] shadow-2xl relative group">
      {/* Header */}
      <div className="p-4 bg-zinc-800/50 border-b border-zinc-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
          <h3 className="font-semibold text-xs uppercase tracking-widest text-zinc-400">AI Portfolio Guide</h3>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className={\`p-1.5 rounded-lg transition-colors \${showHistory ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-700 text-zinc-400'}\`}
            title="Chat History"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button 
            onClick={startNewChat}
            className="p-1.5 rounded-lg hover:bg-zinc-700 text-zinc-400 transition-colors"
            title="New Chat"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Main Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((m, i) => (
          <div key={i} className={\`flex \${m.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
            <div className={\`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed \${
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-zinc-800 text-zinc-100 rounded-tl-none border border-zinc-700'
            }\`}>
              {m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-none border border-zinc-700 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      {/* History Sidebar Overlay */}
      {showHistory && (
        <div className="absolute inset-0 top-[57px] bg-zinc-900/95 backdrop-blur-sm z-10 border-t border-zinc-800 p-4 space-y-4 overflow-y-auto scrollbar-hide">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Previous Conversations</h4>
            <button onClick={() => setShowHistory(false)} className="text-zinc-500 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {sessions.length === 0 ? (
            <div className="text-center py-10 text-zinc-600 text-sm italic">No chat history yet.</div>
          ) : (
            <div className="space-y-2">
              {sessions.map(s => (
                <div 
                  key={s.id}
                  onClick={() => loadSession(s)}
                  className={\`group/item flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer \${
                    s.id === currentSessionId 
                      ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-100' 
                      : 'bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-500 text-zinc-400 hover:text-zinc-200'
                  }\`}
                >
                  <div className="flex-1 truncate mr-2">
                    <p className="text-sm font-medium truncate">{s.title}</p>
                    <p className="text-[10px] opacity-50">{new Date(s.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button 
                    onClick={(e) => deleteSession(s.id, e)}
                    className="opacity-0 group-hover/item:opacity-100 p-1.5 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 bg-zinc-900 border-t border-zinc-800">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask David anything..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder:text-zinc-600"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 text-indigo-500 disabled:text-zinc-700 hover:text-indigo-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};`
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">D</div>
            <span className="font-bold tracking-tight text-xl">David.ai</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#tech" className="hover:text-white transition-colors">Tech Stack</a>
            <a href="#vision" className="hover:text-white transition-colors">Vision 2025</a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 space-y-32 pb-32">
        
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <a 
              href="https://dev.to/challenges/google-cloud-2025" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest hover:bg-indigo-500/20 transition-colors cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Google AI Portfolio Challenge 2025
            </a>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter">
              Crafting <br />
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Intelligent UIs.
              </span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-lg leading-relaxed">
              Hi, I'm David. I'm a Frontend Developer, Python Developer, and AI Engineer with 3 years of experience building pixel-perfect interfaces and seamless AI integrations.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#portfolio" className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 group">
                See My Projects
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button className="bg-zinc-900 text-white border border-zinc-800 px-8 py-4 rounded-xl font-bold hover:bg-zinc-800 transition-all">
                Download Resume
              </button>
              <button 
                onClick={scrollToTech}
                className="flex items-center gap-2 px-6 py-4 rounded-xl font-bold hover:bg-zinc-800 transition-all text-zinc-300 border border-transparent hover:border-zinc-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                </svg>
                View Source
              </button>
            </div>
          </div>
          <div className="relative">
            <AIGuide />
            <div className="absolute -z-10 -top-20 -right-20 w-64 h-64 bg-indigo-600/20 rounded-full blur-[120px]"></div>
            <div className="absolute -z-10 -bottom-20 -left-20 w-64 h-64 bg-purple-600/20 rounded-full blur-[120px]"></div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="space-y-12">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3 aspect-square rounded-3xl bg-zinc-900 border border-zinc-800 overflow-hidden relative group">
              <img src="https://picsum.photos/seed/david_frontend/800/800" alt="David" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-60"></div>
            </div>
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold flex items-center gap-4">
                About Me
                <div className="h-[1px] flex-1 bg-zinc-800"></div>
              </h2>
              <div className="text-zinc-400 space-y-4 text-lg">
                <p>
                  I'm David, a passionate Frontend Developer, Python Developer, and AI Engineer. Over the last 3 years, I've focused on the intersection of user experience, backend logic, and machine intelligence.
                </p>
                <p>
                  My expertise lies in the React ecosystem and Python backend services, where I create complex interfaces and robust data pipelines, while seamlessly integrating AI capabilities via the Gemini API. I believe that the future of the web is intelligent and interactive.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Experience', val: '3 Years' },
                  { label: 'Projects', val: '15+' },
                  { label: 'Core Stack', val: 'React & Python' },
                  { label: 'Focus', val: 'AI-Driven UX' }
                ].map((stat, i) => (
                  <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl text-center">
                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-1">{stat.label}</p>
                    <p className="text-xl font-bold text-white">{stat.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold tracking-tight">Selected Work</h2>
            <p className="text-zinc-400">A look into some of the AI-powered frontend and backend solutions I've developed.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {project.tech.slice(0, 2).map((t, i) => (
                      <span key={i} className="bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-md font-bold uppercase tracking-widest">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-zinc-100">{project.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex -space-x-2">
                      {project.tech.map((t, i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-[8px] font-bold text-zinc-300">
                          {t.charAt(0)}
                        </div>
                      ))}
                    </div>
                    <a 
                      href={project.link || "#"} 
                      target={project.link ? "_blank" : "_self"}
                      rel={project.link ? "noopener noreferrer" : ""}
                      className="text-indigo-400 hover:text-indigo-300 text-sm font-bold flex items-center gap-1 group"
                    >
                      {project.link?.includes('github.com') ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="mr-1">
                             <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                          </svg>
                          Source Code
                        </>
                      ) : (
                        <>
                          Details
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </>
                      )}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How I Built It Section */}
        <section id="tech" className="space-y-12 bg-zinc-900/30 border border-zinc-800 rounded-[40px] p-8 md:p-16">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold leading-tight">Frontend, Python & <br /> AI Expertise.</h2>
              <div className="space-y-6 text-zinc-400">
                <p>
                  With 3 years in the industry, I've mastered the art of building responsive interfaces and robust Python backends. This portfolio engine showcases my proficiency in modern full-stack AI development.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Modern React</h4>
                      <p className="text-sm">Architecting scalable UIs with React 19, Server Components, and optimized rendering.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div 
                      onClick={handlePythonClick}
                      className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 cursor-pointer hover:bg-blue-500/20 hover:scale-110 transition-all"
                      role="button"
                      aria-label="Click to learn more about Python"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Python Mastery</h4>
                      <p className="text-sm">Developing data pipelines, automation scripts, and AI-integrated backend services.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Multimodal AI</h4>
                      <p className="text-sm">Integrating text, image, and audio capabilities using the Google GenAI SDK.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['React', 'Python', 'TypeScript', 'Next.js', 'Google Cloud Run', 'Gemini API', 'Node.js', 'Tailwind'].map((tech) => (
                <div 
                  key={tech} 
                  onClick={tech === 'Python' ? handlePythonClick : undefined}
                  className={`bg-zinc-950 border border-zinc-800 p-6 rounded-3xl flex items-center justify-center transition-all ${
                    tech === 'Python' 
                      ? 'cursor-pointer hover:bg-zinc-900 hover:border-blue-500/50 hover:scale-105 shadow-lg hover:shadow-blue-500/10' 
                      : 'hover:border-zinc-600'
                  }`}
                >
                  <span className={`font-bold tracking-tight text-center ${tech === 'Python' ? 'text-blue-400' : 'text-zinc-300'}`}>{tech}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Under the Hood Section: Terminal + Code Explorer */}
          <div className="mt-8 grid lg:grid-cols-2 gap-8">
            {/* Terminal */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-zinc-300">Deployed on Google Cloud Run</h3>
              <div className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-zinc-800 shadow-2xl h-full flex flex-col">
                <div className="flex items-center gap-2 px-4 py-3 bg-[#252526] border-b border-black/50 flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  <span className="ml-2 text-xs text-zinc-500 font-mono">bash — gcloud deploy</span>
                </div>
                <div className="p-6 font-mono text-sm overflow-x-auto flex-1">
                  <div className="flex">
                    <span className="text-green-400 mr-2">➜</span>
                    <span className="text-blue-400">~</span>
                    <span className="text-zinc-400 ml-2">gcloud run deploy gemini-portfolio-engine \</span>
                  </div>
                  <div className="pl-8 text-zinc-300">
                    <span className="text-zinc-500">--source</span> . \<br/>
                    <span className="text-zinc-500">--region</span> africa-south1 \<br/>
                    <span className="text-zinc-500">--no-allow-unauthenticated</span> \<br/>
                    <span className="text-zinc-500">--labels</span> category=dev-portfolio
                  </div>
                  <div className="mt-4 text-zinc-500 animate-pulse">
                    Building and pushing image to Google Container Registry...<br/>
                    Deploying container to Cloud Run service [gemini-portfolio-engine] in region [africa-south1]...<br/>
                    <span className="text-green-400">✔</span> Service [gemini-portfolio-engine] has been deployed and is serving 100 percent of traffic.
                  </div>
                </div>
              </div>
            </div>

            {/* Code Explorer */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-zinc-300">Explore Source Code</h3>
              <div className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-zinc-800 shadow-2xl h-full flex flex-col">
                 <div className="flex items-center justify-between bg-[#252526] border-b border-black/50 overflow-x-auto scrollbar-hide pr-4">
                  <div className="flex">
                    <div className="flex items-center px-4 py-3 border-r border-black/50 flex-shrink-0 gap-2">
                       <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                       <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                       <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    {Object.keys(FILES).map((fileName) => (
                      <button
                        key={fileName}
                        onClick={() => setActiveFile(fileName as keyof typeof FILES)}
                        className={`px-4 py-3 text-xs font-mono border-r border-black/50 hover:bg-[#1e1e1e] transition-colors whitespace-nowrap ${
                          activeFile === fileName ? 'bg-[#1e1e1e] text-zinc-200' : 'bg-[#2d2d2d] text-zinc-500'
                        }`}
                      >
                        {fileName}
                      </button>
                    ))}
                  </div>
                  <a href="https://github.com/opara12/gemini-portfolio-engine" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-500 hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap ml-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                    </svg>
                    View on GitHub
                  </a>
                </div>
                <div className="p-4 font-mono text-xs md:text-sm overflow-auto h-[300px] text-zinc-300 leading-relaxed custom-scrollbar">
                  <pre>{FILES[activeFile]}</pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Board Section */}
        <section id="vision" className="space-y-6">
          <div className="bg-gradient-to-b from-indigo-600/10 to-transparent p-12 rounded-[40px] border border-indigo-500/20">
            <VisionBoard />
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-32 border-t border-zinc-800 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Let's build the future.</h2>
            <p className="text-zinc-500">I'm available for senior frontend roles, Python development, and innovative AI engineering projects.</p>
            <div className="flex justify-center gap-6 pt-4">
              <a 
                href="https://github.com/opara12" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all group"
                aria-label="GitHub"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com/in/opara12" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all group"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.432.567-.88 1.234-.88.87 0 1.218.664 1.218 1.64v3.951h2.4V9.251c0-2.204-1.177-3.23-2.747-3.23-1.282 0-1.849.716-2.164 1.203h.016V6.169H7.014c.032.664 0 7.225 0 7.225z"/>
                </svg>
              </a>
              <a 
                href="https://twitter.com/opara12" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all group"
                aria-label="Twitter"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="text-zinc-600 text-xs font-mono py-8 uppercase">
            &copy; 2025 DAVID'S AI PORTFOLIO. BUILT FOR THE GOOGLE AI CHALLENGE. DEPLOYED ON GOOGLE CLOUD RUN.
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;
