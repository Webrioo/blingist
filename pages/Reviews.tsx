import React, { useState } from 'react';
import { REVIEWS } from '../constants';
import { Star, Send } from 'lucide-react';

const Reviews: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your feedback! This is a demo form.");
    setFormData({ name: '', rating: 5, comment: '' });
  };

  return (
    <div className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl font-bold text-charcoal mb-4">Customer Love</h1>
        <p className="text-gray-500">See what our beautiful customers have to say about BLINGIST.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Reviews List */}
        <div className="space-y-8">
          <h2 className="font-serif text-2xl font-bold mb-6">Recent Reviews</h2>
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
              <div className="absolute -top-3 -left-3 bg-primary-100 text-primary-600 p-2 rounded-full">
                <Star size={20} fill="currentColor" />
              </div>
              <div className="flex justify-between items-start mb-4 pl-4">
                 <div>
                   <h3 className="font-bold text-charcoal">{review.name}</h3>
                   <span className="text-xs text-gray-400">{review.date}</span>
                 </div>
                 <div className="flex text-yellow-400">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-200"} />
                   ))}
                 </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">"{review.comment}"</p>
            </div>
          ))}
          
          <div className="bg-primary-50 p-6 rounded-xl border border-primary-100 flex items-center justify-center text-center">
            <p className="text-primary-800 font-medium">
              We have served 500+ happy customers across Pakistan!
            </p>
          </div>
        </div>

        {/* Feedback Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 h-fit sticky top-24">
          <h2 className="font-serif text-2xl font-bold mb-2">Write a Review</h2>
          <p className="text-gray-500 text-sm mb-6">Share your experience with us.</p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent outline-none transition-all"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({...formData, rating: star})}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      size={28} 
                      className={star <= formData.rating ? "text-yellow-400" : "text-gray-300"} 
                      fill={star <= formData.rating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Review</label>
              <textarea
                id="comment"
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent outline-none transition-all"
                placeholder="How was your experience?"
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="w-full bg-charcoal text-white py-3 rounded-lg font-bold hover:bg-primary-600 transition-colors shadow-lg hover:shadow-primary-200 flex items-center justify-center"
            >
              Submit Review <Send size={16} className="ml-2" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reviews;