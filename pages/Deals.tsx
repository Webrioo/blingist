import React from 'react';
import { DEALS } from '../constants';
import DealCard from '../components/DealCard';
import { Tag } from 'lucide-react';

const Deals: React.FC = () => {
  return (
    <div className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 text-red-500 rounded-full mb-6">
          <Tag size={32} />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">Mega Deals</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Unbeatable value bundles curated just for you. Grab them while stocks last!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {DEALS.map((deal) => (
          <div key={deal.id} className="h-full">
            <DealCard deal={deal} />
          </div>
        ))}
      </div>
      
      <div className="mt-20 bg-primary-50 rounded-2xl p-8 md:p-12 text-center">
        <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Want a custom bundle?</h3>
        <p className="text-gray-600 mb-8">
          Contact us directly on WhatsApp to create a personalized gift box or bundle for your loved ones.
        </p>
        <a 
          href="https://wa.me/9231359247484" 
          target="_blank" 
          rel="noreferrer"
          className="inline-block px-8 py-3 bg-white border border-primary-200 text-primary-700 font-bold rounded-full hover:bg-primary-600 hover:text-white transition-all"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default Deals;