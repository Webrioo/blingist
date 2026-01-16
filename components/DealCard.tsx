import React from 'react';
import { Deal } from '../types';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface DealCardProps {
  deal: Deal;
}

const DealCard: React.FC<DealCardProps> = ({ deal }) => {
  // Mock add to cart for deals - in a real app, this would add a bundle product
  const { addToCart } = useCart();

  const handleAddToCart = () => {
      // Simulating adding a bundle product
      addToCart({
          id: deal.id,
          name: deal.title,
          price: deal.price,
          description: deal.items.join(', '),
          category: 'scrunchies', // Default
          image: deal.image
      });
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={deal.image} 
          alt={deal.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          SAVE ₨{(deal.originalPrice || 0) - deal.price}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif text-xl font-bold text-charcoal mb-2">{deal.title}</h3>
        <div className="flex-grow">
           <ul className="text-sm text-gray-600 space-y-1 mb-4">
             {deal.items.map((item, idx) => (
               <li key={idx} className="flex items-center">
                 <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2"></span>
                 {item}
               </li>
             ))}
           </ul>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 line-through">₨{deal.originalPrice}</span>
            <span className="text-2xl font-bold text-primary-600 font-serif">₨{deal.price}</span>
          </div>
          <button 
            onClick={handleAddToCart}
            className="bg-charcoal text-white p-3 rounded-full hover:bg-primary-600 transition-colors shadow-lg hover:shadow-primary-200"
            aria-label="Add deal to cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DealCard;