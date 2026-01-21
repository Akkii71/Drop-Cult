
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopNav, BottomNav } from './components/Navigation';
import { ProductCard } from './components/ProductCard';
import { MusicPlayer } from './components/MusicPlayer';
import { AIStylist } from './components/AIStylist';
import { MOCK_PRODUCTS, MOCK_MOODBOARD } from './constants';
import { Product, User } from './types';
import { ShoppingBag, Heart, Share2, MessageCircle, LogOut, Trash2, Chrome } from 'lucide-react';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [currentTab, setCurrentTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // --- Auth Simulation ---
  const handleGoogleLogin = () => {
    // Simulating a smooth Google Auth flow
    setIsLoaded(false);
    setTimeout(() => {
      setUser({
        id: 'u1',
        username: 'NEO_APPRENTICE',
        avatar: 'https://i.pravatar.cc/150?u=streetwear_fan',
        level: 4,
        badges: ['Early Adopter', 'Drop Hunter'],
        points: 420
      });
      setIsAuthenticated(true);
      setIsLoaded(true);
    }, 1500);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentTab('home');
  };

  // --- Cart Actions ---
  const addToCart = (product: Product) => {
    setCart(prev => [...prev, product]);
    setSelectedProduct(null);
    // Visual feedback could be added here
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const cartTotal = useMemo(() => cart.reduce((sum, p) => sum + p.price, 0), [cart]);

  // --- Search & Filtering ---
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // --- Social Actions ---
  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) newSet.delete(postId);
      else newSet.add(postId);
      return newSet;
    });
  };

  // --- Renderers ---

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center p-6 z-[300]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center space-y-12 relative z-10"
        >
          <div className="space-y-4">
            <h1 className="font-editorial text-7xl tracking-tighter italic">DROP_CULT</h1>
            <p className="text-gray-500 uppercase tracking-[0.4em] text-xs">Aesthetic Sovereignty Since 2025</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] backdrop-blur-xl">
            <p className="text-gray-400 mb-10 text-sm leading-relaxed">
              To enter the sanctuary and secure the latest fragments, you must verify your identity.
            </p>
            <button 
              onClick={handleGoogleLogin}
              className="w-full bg-white text-black py-5 rounded-full font-black flex items-center justify-center gap-4 hover:bg-gray-200 transition-all active:scale-95 group"
            >
              <Chrome className="w-6 h-6" />
              <span>SIGN IN WITH GOOGLE</span>
            </button>
          </div>

          <p className="text-[10px] text-gray-700 uppercase tracking-widest">
            By entering, you agree to the cult's terms of digital existence.
          </p>
        </motion.div>
      </div>
    );
  }

  const renderHome = () => (
    <div className="pt-24 pb-40 px-6 max-w-7xl mx-auto">
      <section className="relative h-[60vh] md:h-[70vh] rounded-[60px] overflow-hidden mb-12 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1920" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="font-editorial text-5xl md:text-8xl lg:text-9xl mb-4 leading-tight">
              LIMITS ARE<br/>ILLUSIONS
            </h1>
            <p className="font-handwritten text-2xl md:text-4xl text-white/80">The Echo Drop is Live</p>
          </motion.div>
        </div>
      </section>

      <div className="mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-sm font-bold tracking-[0.3em] text-gray-500 uppercase">Current Inventory</h2>
          <p className="font-editorial text-4xl">ACTIVE_FRAGMENTS</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mb-1 animate-pulse">• Global Supply Low</p>
          <p className="text-xs text-gray-600">Showing {filteredProducts.length} results</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p, i) => (
            <ProductCard 
              key={p.id}
              product={p} 
              onClick={setSelectedProduct} 
              className={i % 3 === 0 ? "md:col-span-8 h-[500px]" : "md:col-span-4 h-[500px]"}
            />
          ))
        ) : (
          <div className="col-span-12 py-32 text-center border border-dashed border-white/10 rounded-[40px]">
            <p className="font-editorial text-2xl text-gray-600 uppercase">Nothing found in the void</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderMoodboard = () => (
    <div className="pt-28 pb-40 max-w-4xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="font-editorial text-7xl mb-4 uppercase italic">CULT_FEED</h2>
        <p className="text-gray-500 uppercase tracking-[0.5em] text-xs">Visuals curated by the collective</p>
      </div>
      <div className="space-y-24">
        {MOCK_MOODBOARD.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-[#0f0f0f] rounded-[50px] overflow-hidden border border-white/5 group"
          >
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src={item.user.avatar} className="w-10 h-10 rounded-full grayscale border border-white/10" alt="User" />
                <span className="font-bold tracking-tight text-sm uppercase">{item.user.username}</span>
              </div>
              <button className="bg-white/5 hover:bg-white text-gray-400 hover:text-black px-5 py-2 rounded-full text-[10px] font-black uppercase transition-all">Connect</button>
            </div>
            
            <div className="relative overflow-hidden aspect-[4/5]">
              <img src={item.url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" alt="Mood" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">Tagged Items</p>
                  <div className="flex gap-2">
                    {item.taggedProducts.map(id => (
                      <span key={id} className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] border border-white/10">#{MOCK_PRODUCTS.find(p => p.id === id)?.name}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 flex items-center justify-between">
              <div className="flex items-center gap-8">
                <button 
                  onClick={() => toggleLike(item.id)}
                  className="flex items-center gap-2 group transition-all active:scale-125"
                >
                  <Heart className={`w-6 h-6 transition-colors ${likedPosts.has(item.id) ? 'fill-pink-500 text-pink-500' : 'hover:text-pink-400'}`} />
                  <span className="text-sm font-bold">{likedPosts.has(item.id) ? item.likes + 1 : item.likes}</span>
                </button>
                <MessageCircle className="w-6 h-6 cursor-pointer hover:text-indigo-400 transition-colors" />
                <Share2 className="w-6 h-6 cursor-pointer hover:text-cyan-400 transition-colors" />
              </div>
              <ShoppingBag className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform text-white/40 hover:text-white" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderCart = () => (
    <div className="pt-40 pb-40 px-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-baseline mb-16">
        <h2 className="font-editorial text-7xl uppercase">YOUR_BAG</h2>
        <span className="text-gray-500 font-bold uppercase tracking-widest">{cart.length} items</span>
      </div>

      {cart.length > 0 ? (
        <div className="space-y-6">
          {cart.map((item, idx) => (
            <motion.div 
              key={`${item.id}-${idx}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-8 p-8 bg-white/5 rounded-[40px] border border-white/10 group"
            >
              <img src={item.image} className="w-32 h-32 rounded-3xl object-cover grayscale group-hover:grayscale-0 transition-all" alt={item.name} />
              <div className="flex-1">
                <h3 className="font-editorial text-2xl uppercase">{item.name}</h3>
                <p className="text-gray-500 text-sm italic">"{item.tagline}"</p>
              </div>
              <div className="text-right flex flex-col items-end gap-4">
                <p className="text-2xl font-editorial">${item.price}</p>
                <button 
                  onClick={() => removeFromCart(idx)}
                  className="text-gray-600 hover:text-pink-500 transition-colors p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}

          <div className="mt-16 p-12 bg-indigo-600/10 border border-indigo-500/20 rounded-[50px] space-y-8">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 uppercase tracking-[0.3em] font-bold">Total Allocation</span>
              <span className="text-5xl font-editorial">${cartTotal}</span>
            </div>
            <button className="w-full bg-white text-black py-6 rounded-full font-black text-xl hover:scale-[1.02] transition-transform active:scale-95 shadow-2xl">
              FINALIZE SECURE SHIPMENT
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center p-24 bg-white/[0.02] border border-dashed border-white/10 rounded-[60px]">
          <ShoppingBag className="w-16 h-16 mx-auto mb-8 text-gray-800" />
          <p className="text-gray-400 font-editorial text-2xl mb-4">THE VOID IS EMPTY</p>
          <button onClick={() => setCurrentTab('home')} className="bg-white text-black px-12 py-4 rounded-full font-bold uppercase hover:scale-105 transition-transform">Begin Hunt</button>
        </div>
      )}
    </div>
  );

  const renderProductDetail = (product: Product) => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[100] bg-[#0a0a0a] overflow-y-auto"
    >
      <button 
        onClick={() => setSelectedProduct(null)}
        className="fixed top-8 left-8 z-[110] bg-white text-black p-4 rounded-full transition-all hover:scale-110 shadow-2xl"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <div className="min-h-screen flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-[60vh] md:h-screen sticky top-0 overflow-hidden">
           <img src={product.image} className="w-full h-full object-cover grayscale" alt={product.name} />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
           <div className="absolute bottom-12 left-12 right-12">
              <div className="flex items-center gap-4 mb-4">
                {product.mood.map(m => (
                  <span key={m} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] uppercase font-bold text-white/60 border border-white/10">#{m}</span>
                ))}
              </div>
              <h2 className="font-editorial text-7xl md:text-9xl leading-[0.8]">{product.name}</h2>
           </div>
        </div>

        <div className="w-full md:w-1/2 p-12 md:p-24 bg-[#0a0a0a] border-l border-white/5">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <span className="bg-indigo-600 text-white px-4 py-1 text-[10px] font-black uppercase rounded-full">Archive #0{product.id}</span>
              <span className="text-white/20 uppercase tracking-[0.5em] text-[10px] font-bold">{product.category}</span>
            </div>

            <p className="font-handwritten text-5xl mb-8 text-indigo-300 drop-shadow-lg">"{product.tagline}"</p>
            
            <p className="text-xl text-gray-500 leading-relaxed mb-16 font-light">
              {product.description} Part of the limited collective series. Engineered for those who exist between the frames of reality.
            </p>

            <div className="grid grid-cols-2 gap-12 mb-20">
              <div className="group">
                <h4 className="text-[10px] text-gray-600 uppercase tracking-[0.3em] mb-4 font-black group-hover:text-indigo-400 transition-colors">Fragment Cost</h4>
                <p className="text-4xl font-editorial">${product.price}</p>
              </div>
              <div>
                <h4 className="text-[10px] text-gray-600 uppercase tracking-[0.3em] mb-4 font-black">Stock Status</h4>
                <p className={`text-4xl font-editorial ${product.limited ? 'text-pink-500' : 'text-emerald-500'}`}>
                  {product.limited ? `LTD_${product.stockCount}` : 'RESTOCKED'}
                </p>
              </div>
            </div>

            <div className="space-y-6">
               <button 
                 onClick={() => addToCart(product)}
                 className="w-full bg-white text-black py-7 rounded-full font-black text-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
               >
                 SECURE THIS PIECE
               </button>
               <div className="flex justify-between items-center px-4">
                 <p className="text-[9px] text-gray-700 uppercase tracking-[0.3em]">Verified Authenticity</p>
                 <p className="text-[9px] text-gray-700 uppercase tracking-[0.3em]">Eco-Conscious Build</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="relative min-h-screen selection:bg-indigo-500 selection:text-white">
      <TopNav 
        onTabChange={setCurrentTab} 
        currentTab={currentTab} 
        onSearch={() => {}} 
        onProfile={() => setCurrentTab('profile')} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <BottomNav onTabChange={setCurrentTab} currentTab={currentTab} onSearch={() => {}} onProfile={() => setCurrentTab('profile')} cartCount={cart.length} />
      
      <MusicPlayer />
      <AIStylist currentCart={cart} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {renderHome()}
            </motion.div>
          )}
          {currentTab === 'moodboard' && (
            <motion.div key="mood" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {renderMoodboard()}
            </motion.div>
          )}
          {currentTab === 'cart' && (
             <motion.div key="cart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {renderCart()}
            </motion.div>
          )}
          {currentTab === 'profile' && (
             <motion.div
              key="profile"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="pt-32 pb-40 px-6 flex flex-col items-center"
            >
              <div className="relative w-48 h-48 mb-12 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-600 via-purple-600 to-indigo-600 rounded-full animate-spin-slow blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <img src={user?.avatar} className="relative w-full h-full rounded-full border-4 border-white/10 grayscale hover:grayscale-0 transition-all cursor-pointer p-1 bg-black" alt="Profile" />
                <div className="absolute -bottom-2 -right-2 bg-indigo-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-xl">Lv. {user?.level}</div>
              </div>
              
              <h2 className="font-editorial text-6xl mb-4 tracking-tighter italic">{user?.username}</h2>
              <p className="text-gray-500 uppercase tracking-[0.4em] text-[10px] font-bold mb-12">Authorized Community Member</p>

              <div className="grid grid-cols-3 gap-8 w-full max-w-2xl mb-16">
                {[
                  { label: 'Points', value: user?.points },
                  { label: 'Drops', value: '03' },
                  { label: 'Rank', value: 'Initiate' }
                ].map((stat, i) => (
                  <div key={i} className="text-center p-8 bg-white/5 rounded-[40px] border border-white/10 hover:border-white/20 transition-colors">
                    <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black mb-2">{stat.label}</p>
                    <p className="text-3xl font-editorial">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 w-full max-w-sm">
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-3 py-5 rounded-full border border-white/10 text-gray-500 hover:text-pink-500 hover:border-pink-500/30 transition-all font-bold uppercase text-xs tracking-widest"
                >
                  <LogOut className="w-4 h-4" />
                  Terminal Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {selectedProduct && renderProductDetail(selectedProduct)}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] bg-black flex items-center justify-center"
          >
             <motion.div 
               animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
               transition={{ duration: 1.5, repeat: Infinity }}
               className="font-editorial text-5xl tracking-[0.8em] text-white italic"
             >
               DROP_CULT
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
