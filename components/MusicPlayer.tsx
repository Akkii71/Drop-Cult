
import React, { useState } from 'react';
import { Play, Pause, SkipForward, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayer, setShowPlayer] = useState(true);

  return (
    <AnimatePresence>
      {showPlayer && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-28 right-6 z-40 bg-black/60 backdrop-blur-lg rounded-2xl p-4 border border-white/10 flex items-center gap-4 w-72"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex-shrink-0 relative overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="flex gap-1 h-1/2 items-end">
                 {[1,2,3,4].map(i => (
                   <motion.div 
                     key={i}
                     animate={{ height: isPlaying ? ['20%', '80%', '40%'] : '20%' }}
                     transition={{ repeat: Infinity, duration: 0.5 + i*0.1 }}
                     className="w-1 bg-white"
                   />
                 ))}
               </div>
             </div>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-white truncate">CULT VIBES VOL. 1</h4>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Underground Radio</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsPlaying(!isPlaying)} className="hover:scale-110 transition-transform">
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <SkipForward className="w-4 h-4 text-gray-500 cursor-pointer" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
