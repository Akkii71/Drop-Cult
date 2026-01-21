
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, className = "" }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(product)}
      className={`relative group cursor-pointer rounded-[40px] overflow-hidden bg-[#1a1a1a] shadow-2xl ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 transition-opacity group-hover:opacity-40" />
      
      {/* Product Image */}
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
      />

      {/* Glow Overlay */}
      <div className="absolute inset-0 border-[3px] border-transparent group-hover:border-white/10 transition-all duration-500 rounded-[40px] pointer-events-none" />
      
      {/* Content */}
      <div className="absolute bottom-8 left-0 right-0 px-8 z-20 text-center">
        <h3 className="font-editorial text-xl uppercase tracking-wider mb-1 drop-shadow-lg">
          {product.name}
        </h3>
        <p className="font-handwritten text-lg text-white/90 drop-shadow">
          {product.tagline}
        </p>
      </div>

      {/* Limited Badge */}
      {product.limited && (
        <div className="absolute top-6 right-6 z-20 px-3 py-1 bg-white text-black text-[10px] font-bold tracking-tighter rounded-full uppercase">
          Limited
        </div>
      )}
    </motion.div>
  );
};
