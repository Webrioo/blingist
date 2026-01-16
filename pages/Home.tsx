import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';
import { DEALS } from '../constants';
import DealCard from '../components/DealCard';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Image/Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://drive.google.com/uc?export=view&id=1pymdtXy5ZvZmL-wukeIZYSgtf4Fp79J4
" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-50/90 via-white/70 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-4 rounded-full bg-white/60 backdrop-blur-md border border-primary-200 text-primary-800 text-xs font-bold tracking-[0.2em] uppercase mb-8 shadow-sm">
              New Collection 2024
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-charcoal mb-6 leading-tight">
              Elegance in <br/>
              <span className="text-primary-600 italic">Every Detail</span>
            </h1>
            <p className="text-lg md:text-xl text-charcoal/80 mb-10 font-light leading-relaxed">
              Discover our handcrafted collection of premium scrunchies, earrings, and bows designed to add a daily touch of sparkle.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link 
                to="/shop" 
                className="px-10 py-4 bg-charcoal text-white rounded-full font-medium hover:bg-primary-600 transition-all shadow-xl hover:shadow-primary-300 hover:-translate-y-1 flex items-center justify-center text-sm tracking-widest uppercase"
              >
                Shop Now
              </Link>
              <Link 
                to="/deals" 
                className="px-10 py-4 bg-white/80 backdrop-blur-sm text-charcoal border border-charcoal/20 rounded-full font-medium hover:bg-white transition-all hover:-translate-y-1 flex items-center justify-center text-sm tracking-widest uppercase"
              >
                View Deals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features / Mission */}
      <section className="bg-white py-16 border-y border-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-100 transition-colors duration-300">
                <Star size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3 text-charcoal">Premium Quality</h3>
              <p className="text-gray-500 leading-relaxed font-light">Hand-picked materials ensuring durability and comfort for daily wear.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-100 transition-colors duration-300">
                <ShieldCheck size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3 text-charcoal">Stylish Designs</h3>
              <p className="text-gray-500 leading-relaxed font-light">Curated collections that keep you ahead of the fashion curve.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-100 transition-colors duration-300">
                <Truck size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3 text-charcoal">Fast Delivery</h3>
              <p className="text-gray-500 leading-relaxed font-light">Quick and reliable shipping across Pakistan right to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary-500 font-bold tracking-widest text-xs uppercase mb-2 block">Don't Miss Out</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-6">Exclusive Bundles</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-light text-lg">
            Get more for less with our specially curated sets. Perfect for gifting or treating yourself.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {DEALS.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/deals" className="inline-flex items-center text-charcoal font-bold hover:text-primary-600 transition-colors border-b-2 border-primary-200 hover:border-primary-500 pb-1">
            Explore All Bundles <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Brand Story Snippet */}
      <section className="bg-primary-50/50 py-20 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-50 -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-100 rounded-full blur-3xl opacity-50 -ml-20 -mb-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
               <div className="relative group">
                  <div className="absolute -top-6 -left-6 w-full h-full border-2 border-primary-200 rounded-lg z-0 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                  <img 
                    src="https://picsum.photos/600/400?random=99" 
                    alt="Our Story" 
                    className="rounded-lg shadow-2xl relative z-10 w-full object-cover h-[400px]"
                  />
               </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="font-serif text-4xl font-bold mb-6 text-charcoal">The Blingist Story</h2>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg font-light">
                BLINGIST started with a simple mission: to provide high-quality, elegant accessories that are accessible to everyone. We believe that the right accessory can transform an outfit and boost your confidence.
              </p>
              <p className="text-gray-600 mb-10 leading-relaxed text-lg font-light">
                From our silky soft scrunchies to our statement earrings, every piece is chosen with love and care to ensure you sparkle every day.
              </p>
              <Link to="/contact" className="px-8 py-3 bg-transparent border border-charcoal text-charcoal rounded-md hover:bg-charcoal hover:text-white transition-all uppercase text-sm tracking-widest font-medium">
                Read More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;