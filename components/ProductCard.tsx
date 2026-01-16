import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus, Check, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors ? product.colors[0] : undefined
  );
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary-100/50 transition-all duration-300 border border-gray-100 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        
        {/* Overlay Action Button (Desktop) */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none md:pointer-events-auto">
          <button 
             onClick={handleAdd}
             disabled={isAdded}
             className="hidden md:flex transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-charcoal px-6 py-2 rounded-full font-medium items-center shadow-lg hover:bg-primary-600 hover:text-white"
          >
             {isAdded ? 'Added' : 'Quick Add'}
          </button>
        </div>

        {product.isNew && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-charcoal text-[10px] font-bold tracking-widest px-3 py-1 uppercase border border-gray-100 shadow-sm">
            New
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-3">
           <h3 className="font-serif text-lg font-bold text-charcoal group-hover:text-primary-600 transition-colors truncate">
             {product.name}
           </h3>
           <p className="text-gray-500 text-xs line-clamp-2 mt-1 min-h-[2.5em] font-light">
             {product.description}
           </p>
        </div>

        {/* Color Selection */}
        {product.colors && (
          <div className="mb-4 min-h-[28px]">
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => {
                 const bgStyle = color.toLowerCase() === 'maroon' ? '#800000' : color.toLowerCase();
                 return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-5 h-5 rounded-full border border-gray-200 transition-transform hover:scale-110 focus:outline-none ${selectedColor === color ? 'ring-2 ring-primary-400 ring-offset-2 scale-110' : ''}`}
                    style={{ backgroundColor: bgStyle }}
                    title={color}
                    aria-label={`Select ${color}`}
                  />
                 );
              })}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <span className="font-serif text-xl font-bold text-charcoal">₨{product.price}</span>
          
          {/* Mobile Add Button / Desktop Fallback */}
          <button
            onClick={handleAdd}
            disabled={isAdded}
            className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 border
              ${isAdded 
                ? 'bg-green-50 border-green-200 text-green-600' 
                : 'bg-white border-gray-200 text-charcoal hover:bg-charcoal hover:text-white'
              }
            `}
          >
            {isAdded ? <Check size={18} /> : <Plus size={20} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;