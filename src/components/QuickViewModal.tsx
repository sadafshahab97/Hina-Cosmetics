import React, { useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleWhatsAppClick = () => {
    const message = `Hi Hina's Cosmetics! I'm interested in buying: ${product.name} (${product.brand}) for Rs. ${product.price.toLocaleString()}. Is it available?`;
    window.open(`https://wa.me/923000000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 md:bg-transparent rounded-full text-charcoal hover:text-gold transition-colors"
        >
          <X size={24} />
        </button>

        {/* Image */}
        <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:min-h-[500px] bg-cream">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-widest text-gold mb-3">{product.brand}</span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4 leading-tight">{product.name}</h2>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xl font-medium">Rs. {product.price.toLocaleString()}</span>
            {product.inStock ? (
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 uppercase tracking-wider">In Stock</span>
            ) : (
              <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 uppercase tracking-wider">Out of Stock</span>
            )}
          </div>

          <p className="text-sm text-charcoal-light leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex flex-col gap-4 mt-auto">
            <button 
              onClick={handleWhatsAppClick}
              disabled={!product.inStock}
              className={`flex items-center justify-center gap-2 w-full py-4 px-6 text-sm font-medium uppercase tracking-wider transition-colors ${
                product.inStock 
                  ? 'bg-charcoal text-white hover:bg-gold' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <MessageCircle size={18} />
              {product.inStock ? 'Buy via WhatsApp' : 'Out of Stock'}
            </button>
            <Link 
              to={`/product/${product.id}`}
              onClick={onClose}
              className="text-center text-sm font-medium text-charcoal underline underline-offset-4 hover:text-gold transition-colors"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
