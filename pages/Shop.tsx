import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Shop: React.FC = () => {
  const categories = [
    {
      id: 'earrings',
      title: 'Earrings',
      description: 'Specially made, quality-focused designs for daily and party wear.',
      image: 'https://drive.google.com/uc?export=view&id=14SolC7N1LGNCkpZxPTNrdUk97TmciLx4'  ,
      color: 'bg-rose-50'
    },
    {
      id: 'scrunchies',
      title: 'Scrunchies',
      description: 'Soft, vibrant, and hair-friendly scrunchies in every color you need.',
      image:  <img src="https://drive.google.com/uc?export=view&id=1ys6Nu3Dvmds7HCh0xp16An2dKzmS8xcJ" alt="Hero Background" className="w-full h-full object-cover" />
      ,
      color: 'bg-primary-50'
    },
    {
      id: 'bows',
      title: 'Hair Bows',
      description: 'Add a cute and elegant touch with our premium hair bows.',
      image: 'https://drive.google.com/uc?export=view&id=1dSVMtyYztynvPr7eWf3FNrViNjAbDt3x',
      color: 'bg-amber-50'
    }
  ];

  return (
    <div className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">Shop Collections</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Explore our wide range of accessories designed to complement your unique style.</p>
      </div>

      <div className="space-y-24">
        {categories.map((cat, index) => (
          <motion.div 
            key={cat.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-20`}
          >
            <div className="w-full md:w-1/2 h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
              <img src={cat.image} alt={cat.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            </div>
            
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="font-serif text-4xl font-bold mb-6 text-charcoal">{cat.title}</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {cat.description}
              </p>
              <Link 
                to={`/shop/${cat.id}`}
                className="inline-flex items-center px-8 py-4 bg-charcoal text-white rounded-full hover:bg-primary-600 transition-colors shadow-lg hover:shadow-primary-200"
              >
                Shop {cat.title} <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Shop;