import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  return (
    <>
      <div className="group relative flex flex-col bg-white overflow-hidden transition-all duration-300 hover:shadow-xl">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-gold text-white text-[10px] uppercase tracking-wider px-2 py-1 font-medium">
              New
            </span>
          )}
          {!product.inStock && (
            <span className="bg-charcoal text-white text-[10px] uppercase tracking-wider px-2 py-1 font-medium">
              Sold Out
            </span>
          )}
        </div>

        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          
          {/* Hover Actions */}
          <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <button 
              onClick={(e) => {
                e.preventDefault();
                setIsQuickViewOpen(true);
              }}
              className="bg-white text-charcoal p-3 rounded-full hover:bg-gold hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
              aria-label="Quick view"
            >
              <Eye size={18} />
            </button>
            <Link 
              to={`/product/${product.id}`}
              className="bg-white text-charcoal p-3 rounded-full hover:bg-gold hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
              aria-label="View details"
            >
              <ShoppingBag size={18} />
            </Link>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-5 flex flex-col flex-grow text-center">
          <span className="text-[10px] uppercase tracking-widest text-charcoal-light mb-2">{product.brand}</span>
          <Link to={`/product/${product.id}`} className="font-serif text-lg mb-2 hover:text-gold transition-colors line-clamp-2">
            {product.name}
          </Link>
          <div className="mt-auto">
            <span className="text-sm font-medium">Rs. {product.price.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {isQuickViewOpen && (
        <QuickViewModal product={product} onClose={() => setIsQuickViewOpen(false)} />
      )}
    </>
  );
}
