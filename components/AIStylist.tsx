
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, BrainCircuit, Command } from 'lucide-react';
import { getAIStylingAdvice } from '../services/geminiService';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

interface AIStylistProps {
  currentCart?: Product[];
}

export const AIStylist: React.FC<AIStylistProps> = ({ currentCart = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState('');
  const [suggestion, setSuggestion] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    const inventoryText = MOCK_PRODUCTS.map(p => `${p.name} (${p.category}) - ${p.price}$`).join(', ');
    const cartText = currentCart.length > 0 
      ? `User already has: ${currentCart.map(p => p.name).join(', ')}.` 
      : "User's bag is currently empty.";
    
    const context = `${cartText} Full inventory: ${inventoryText}`;
    const result = await getAIStylingAdvice(mood, context);
    setSuggestion(result);
    setLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed top-32 right-6 z-40 bg-white text-black rounded-full p-4 shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:scale-110 transition-all flex items-center gap-3 font-black text-xs uppercase group"
      >
        <div className="relative">
          <BrainCircuit className="w-5 h-5" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-indigo-500 blur-md -z-10 rounded-full"
          />
        </div>
        <span className="hidden md:inline tracking-tighter italic">NEURAL_STYLIST</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md z-[500] bg-[#0a0a0a] border-l border-white/10 p-10 shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-3">
                <Command className="w-5 h-5 text-indigo-500" />
                <h2 className="font-editorial text-4xl italic tracking-tighter uppercase">AI_CONSULT</h2>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 space-y-10 overflow-y-auto pr-2 custom-scrollbar">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Session Prompt</label>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  Input your current vibration or desired aesthetic state. The neural engine will curate a composition from our archive.
                </p>
                <textarea 
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="e.g. Midnight neon drifting in Tokyo..."
                  className="w-full h-32 bg-white/[0.03] border border-white/10 rounded-3xl p-6 text-white outline-none focus:border-indigo-500/50 transition-all mb-4 resize-none font-medium placeholder:text-gray-800"
                />
              </div>

              <button 
                onClick={handleAskAI}
                disabled={loading || !mood.trim()}
                className="w-full bg-white text-black py-6 rounded-full font-black text-lg flex items-center justify-center gap-3 hover:bg-gray-200 transition-all disabled:opacity-20 disabled:grayscale group"
              >
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>PROCESS REQUEST</span>
                  </>
                )}
              </button>

              <AnimatePresence>
                {suggestion && (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 space-y-8"
                  >
                    <div className="p-8 bg-indigo-600/5 rounded-[40px] border border-indigo-500/20">
                      <h3 className="text-sm font-black mb-4 text-indigo-400 uppercase tracking-[0.2em]">Curated Concept</h3>
                      <p className="font-editorial text-3xl mb-4 italic tracking-tighter">"{suggestion.outfitName}"</p>
                      <p className="text-xs text-gray-400 leading-relaxed italic mb-8 border-l-2 border-indigo-500/30 pl-4">
                        {suggestion.reasoning}
                      </p>
                      
                      <div className="space-y-3">
                        <h4 className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Suggested Fragments</h4>
                        <div className="flex flex-wrap gap-2">
                          {suggestion.suggestedItems.map((item: string, i: number) => (
                            <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-4 py-2 rounded-full uppercase font-bold text-white/80 transition-colors hover:border-white/30 cursor-default">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center text-[8px] text-gray-700 uppercase tracking-[0.4em] font-black">
              <span>Encrypted Feed</span>
              <span>Gemini Pro v3.0</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
