import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MessageCircle, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream px-4 text-center">
        <h2 className="font-serif text-3xl mb-4">Product Not Found</h2>
        <p className="text-charcoal-light mb-8">The product you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="bg-charcoal text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-gold transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleWhatsAppClick = () => {
    const message = `Hi Hina's Cosmetics! I'm interested in buying: ${product.name} (${product.brand}) for Rs. ${product.price.toLocaleString()}. Is it available?`;
    window.open(`https://wa.me/923000000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/shop" className="inline-flex items-center text-sm text-charcoal-light hover:text-gold transition-colors mb-8 uppercase tracking-wider">
          <ArrowLeft size={16} className="mr-2" /> Back to Shop
        </Link>

        <div className="bg-white shadow-sm flex flex-col md:flex-row">
          {/* Product Image */}
          <div className="w-full md:w-1/2 relative bg-cream p-4 md:p-12 flex items-center justify-center">
            {product.isNew && (
              <span className="absolute top-6 left-6 z-10 bg-gold text-white text-xs uppercase tracking-wider px-3 py-1 font-medium">
                New Arrival
              </span>
            )}
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-w-md h-auto object-cover shadow-xl"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col">
            <div className="mb-2">
              <Link to={`/shop?brand=${product.brand}`} className="text-sm uppercase tracking-widest text-gold hover:text-charcoal transition-colors">
                {product.brand}
              </Link>
            </div>
            
            <h1 className="font-serif text-3xl md:text-5xl text-charcoal mb-6 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-cream">
              <span className="text-2xl font-medium">Rs. {product.price.toLocaleString()}</span>
              {product.inStock ? (
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 uppercase tracking-wider border border-green-200">In Stock</span>
              ) : (
                <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 uppercase tracking-wider border border-red-200">Out of Stock</span>
              )}
            </div>

            <div className="prose prose-sm text-charcoal-light mb-10">
              <p className="leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-auto">
              <button 
                onClick={handleWhatsAppClick}
                disabled={!product.inStock}
                className={`flex items-center justify-center gap-3 w-full py-4 px-8 text-sm font-medium uppercase tracking-widest transition-all duration-300 ${
                  product.inStock 
                    ? 'bg-charcoal text-white hover:bg-gold hover:shadow-lg' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <MessageCircle size={20} />
                {product.inStock ? 'Order via WhatsApp' : 'Currently Unavailable'}
              </button>
              
              {product.inStock && (
                <p className="text-center text-xs text-charcoal-light mt-4">
                  Click to chat directly with our sales team.
                </p>
              )}
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 mt-12 pt-8 border-t border-cream">
              <div className="flex items-center gap-3 text-sm text-charcoal-light">
                <ShieldCheck size={20} className="text-gold" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-charcoal-light">
                <Truck size={20} className="text-gold" />
                <span>Fast Delivery in Karachi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
