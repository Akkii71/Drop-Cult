
import React from 'react';
import { Search, ShoppingBag, User, Home, Instagram, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onSearch?: () => void;
  onProfile: () => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  cartCount?: number;
}

export const TopNav: React.FC<NavigationProps> = ({ searchQuery, setSearchQuery, onProfile }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 bg-transparent backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center gap-4 bg-white/[0.03] rounded-full px-6 py-3 w-full max-w-lg border border-white/5 focus-within:border-white/20 transition-all">
        <Search className="w-4 h-4 text-gray-500" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery?.(e.target.value)}
          placeholder="/search fragments" 
          className="bg-transparent border-none outline-none text-xs w-full text-white placeholder-gray-700 uppercase tracking-widest font-bold"
        />
      </div>
      <div className="flex items-center gap-8 ml-6">
        <button className="text-gray-500 hover:text-white transition-colors">
          <Instagram className="w-5 h-5" />
        </button>
        <button onClick={onProfile} className="relative group">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
          <User className="w-6 h-6 relative z-10" />
        </button>
      </div>
    </nav>
  );
};

export const BottomNav: React.FC<NavigationProps> = ({ currentTab, onTabChange, cartCount = 0 }) => {
  const tabs = [
    { id: 'home', icon: Home, label: null },
    { id: 'moodboard', icon: Instagram, label: 'Feed' },
    { id: 'cart', icon: ShoppingCart, label: null },
    { id: 'profile', icon: User, label: null },
  ];

  return (
    <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-[#111]/80 backdrop-blur-2xl rounded-full px-10 py-5 flex items-center gap-12 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={`relative flex items-center gap-3 transition-all ${
            currentTab === id ? 'text-white scale-110' : 'text-gray-600 hover:text-gray-300'
          }`}
        >
          <Icon className="w-5 h-5" />
          {label && <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>}
          {id === 'cart' && cartCount > 0 && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 w-5 h-5 bg-indigo-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#111]"
            >
              {cartCount}
            </motion.div>
          )}
          {currentTab === id && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"
            />
          )}
        </button>
      ))}
    </nav>
  );
};
