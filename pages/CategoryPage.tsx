import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Category } from '../types';
import { ArrowLeft } from 'lucide-react';

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  // Filter products
  const categoryProducts = PRODUCTS.filter(p => p.category === categoryId);

  // Title formatting
  const title = categoryId ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : 'Collection';

  // Category specific content
  const getCategoryMeta = (cat: string) => {
    switch (cat) {
      case 'earrings':
        return "Specially made, quality-focused, stylish designs for daily or party wear.";
      case 'scrunchies':
        return "Gentle on your hair, vibrant for your style. Available in multiple colors.";
      case 'bows':
        return "The perfect finishing touch for any outfit.";
      default:
        return "Browse our collection.";
    }
  };

  if (!categoryId || !['earrings', 'scrunchies', 'bows'].includes(categoryId)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif text-charcoal mb-4">Category not found</h2>
        <Link to="/shop" className="text-primary-600 hover:underline">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb / Back */}
      <div className="mb-8">
        <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-charcoal transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Back to Categories
        </Link>
      </div>

      {/* Header */}
      <div className="mb-12 border-b border-gray-100 pb-8">
        <h1 className="font-serif text-4xl font-bold text-charcoal mb-4">{title}</h1>
        <p className="text-gray-600 max-w-3xl text-lg">
          {getCategoryMeta(categoryId)}
        </p>
      </div>

      {/* Grid */}
      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-gray-50 rounded-lg">
          <p className="text-gray-500">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;