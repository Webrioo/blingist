import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-50 pt-16 pb-8 border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-primary-700">BLINGIST</span>
              <span className="text-xs tracking-widest text-charcoal uppercase">Jewelry & Accessories</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Elevating your style with elegant scrunchies, beautiful bows, and stunning earrings. Quality you can trust, styles you will love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-charcoal mb-4">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">Shop All</Link></li>
              <li><Link to="/shop/scrunchies" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">Scrunchies</Link></li>
              <li><Link to="/shop/earrings" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">Earrings</Link></li>
              <li><Link to="/deals" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">Hot Deals</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-charcoal mb-4">Customer Care</h3>
            <ul className="space-y-3">
              <li><Link to="/contact" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">Contact Us</Link></li>
              <li><Link to="/reviews" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">Reviews</Link></li>
              <li><span className="text-gray-400 text-sm cursor-not-allowed">Shipping Policy</span></li>
              <li><span className="text-gray-400 text-sm cursor-not-allowed">Returns & Exchanges</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-charcoal mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center text-gray-600 hover:text-primary-600 text-sm transition-colors group">
                <Phone size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                <span>WhatsApp: {CONTACT_INFO.whatsapp}</span>
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center text-gray-600 hover:text-primary-600 text-sm transition-colors group">
                <Mail size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center text-gray-600 hover:text-primary-600 text-sm transition-colors group">
                <Instagram size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                <span>{CONTACT_INFO.instagram}</span>
                <ExternalLink size={12} className="ml-1 opacity-50" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-200/60 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} BLINGIST. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             {/* Social Placeholders */}
             <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors cursor-pointer">
               <Instagram size={16} />
             </div>
             <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors cursor-pointer">
               <span className="font-bold text-xs">f</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;