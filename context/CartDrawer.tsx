import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { items, removeFromCart, total, isOpen, toggleCart, clearCart } = useCart();

  const handleCheckout = () => {
    // Generate WhatsApp message
    const lineItems = items.map(item => 
      `• ${item.name} ${item.selectedColor ? `(${item.selectedColor})` : ''} x${item.quantity} - ₨${item.price * item.quantity}`
    ).join('%0A');
    
    const message = `Hi BLINGIST! I'd like to place an order:%0A%0A${lineItems}%0A%0ATotal: ₨${total}`;
    window.open(`https://wa.me/9231359247484?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-primary-50/50">
              <h2 className="font-serif text-xl font-bold text-charcoal flex items-center">
                <ShoppingBag className="mr-2 text-primary-600" size={20} />
                Your Cart
              </h2>
              <button onClick={toggleCart} className="text-gray-400 hover:text-charcoal transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="text-gray-500 font-medium">Your cart is empty.</p>
                  <button onClick={toggleCart} className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-charcoal">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        {item.selectedColor && (
                          <p className="text-xs text-gray-500 mt-1">Color: {item.selectedColor}</p>
                        )}
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-primary-600 font-bold">₨{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 p-6 bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600 font-medium">Subtotal</span>
                  <span className="text-xl font-bold text-charcoal font-serif">₨{total}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-primary-600 text-white py-3 rounded-md font-medium hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Checkout via WhatsApp
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">
                  Shipping calculated at checkout.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;