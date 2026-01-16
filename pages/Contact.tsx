import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      
      {/* Header */}
      <div className="bg-primary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto">We'd love to hear from you. Reach out for orders, queries, or just to say hello.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-20">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Contact Info Side */}
          <div className="w-full md:w-1/2 p-10 md:p-16 bg-white">
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center group">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 group-hover:bg-green-100 transition-colors">
                  <Phone size={24} />
                </div>
                <div className="ml-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">WhatsApp</p>
                  <p className="text-lg text-charcoal font-medium group-hover:text-green-600 transition-colors">{CONTACT_INFO.whatsapp}</p>
                </div>
              </a>

              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center group">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                  <Mail size={24} />
                </div>
                <div className="ml-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Email</p>
                  <p className="text-lg text-charcoal font-medium group-hover:text-blue-600 transition-colors">{CONTACT_INFO.email}</p>
                </div>
              </a>

              <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center group">
                <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 group-hover:bg-pink-100 transition-colors">
                  <Instagram size={24} />
                </div>
                <div className="ml-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Instagram</p>
                  <p className="text-lg text-charcoal font-medium group-hover:text-pink-600 transition-colors">{CONTACT_INFO.instagram}</p>
                </div>
              </a>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-600">
                  <MapPin size={24} />
                </div>
                <div className="ml-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Location</p>
                  <p className="text-lg text-charcoal font-medium">Pakistan (Online Store)</p>
                </div>
              </div>
            </div>
          </div>

          {/* About / Brand Side */}
          <div className="w-full md:w-1/2 bg-primary-50 p-10 md:p-16 flex flex-col justify-center">
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-6">About BLINGIST</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Welcome to <span className="font-bold text-primary-600">BLINGIST</span>, where elegance meets affordability.
              </p>
              <p>
                We are a passionate team dedicated to bringing you the finest selection of hair accessories and jewelry. Our journey began with a simple idea: that every woman deserves to feel beautiful without breaking the bank.
              </p>
              <p>
                We focus intensely on <strong>Quality</strong> and <strong>Design</strong>. Each scrunchie is stitched to perfection, and every earring is selected to make a statement. Whether you are dressing up for a party or adding a cute touch to your daily outfit, we have something for you.
              </p>
            </div>
            <div className="mt-8">
              <img 
                src="https://picsum.photos/600/300?random=88" 
                alt="About Us" 
                className="rounded-lg shadow-md w-full object-cover h-48 opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;