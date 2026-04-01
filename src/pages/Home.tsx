import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Tag, Truck } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Cosmetics" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-charcoal/30"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="block text-cream text-sm md:text-base uppercase tracking-[0.3em] mb-4">
            Authentic Beauty, Delivered
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
            Discover Quiet <span className="italic text-gold-light">Luxury</span>
          </h1>
          <p className="text-cream/90 text-base md:text-lg mb-10 max-w-2xl mx-auto font-light">
            Curated imported cosmetics, skincare, and fragrances for the discerning customer in Karachi.
          </p>
          <Link 
            to="/shop" 
            className="inline-flex items-center justify-center bg-white text-charcoal hover:bg-gold hover:text-white transition-colors duration-300 px-8 py-4 text-sm font-medium uppercase tracking-widest"
          >
            Shop Collection
          </Link>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-12 bg-white border-b border-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-widest text-charcoal-light mb-8">Featuring Top Global Brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="font-serif text-2xl font-bold">L'ORÉAL</span>
            <span className="font-serif text-2xl font-bold">MAYBELLINE</span>
            <span className="font-serif text-2xl font-bold">ESTÉE LAUDER</span>
            <span className="font-serif text-2xl font-bold">CLINIQUE</span>
            <span className="font-serif text-2xl font-bold">ARMANI</span>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-2">New Arrivals</h2>
              <p className="text-charcoal-light text-sm">The latest additions to our curated collection.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-sm font-medium text-charcoal hover:text-gold transition-colors uppercase tracking-wider">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center text-sm font-medium text-charcoal hover:text-gold transition-colors uppercase tracking-wider">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/shop?category=Skincare" className="group relative h-[400px] overflow-hidden bg-cream">
              <img 
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop" 
                alt="Skincare" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent flex flex-col justify-end p-10">
                <h3 className="font-serif text-3xl text-white mb-2">Skincare</h3>
                <span className="text-cream text-sm uppercase tracking-widest flex items-center group-hover:text-gold transition-colors">
                  Shop Now <ArrowRight size={16} className="ml-2" />
                </span>
              </div>
            </Link>
            <Link to="/shop?category=Makeup" className="group relative h-[400px] overflow-hidden bg-cream">
              <img 
                src="https://images.unsplash.com/photo-1596462502278-27bf85033e5a?q=80&w=1000&auto=format&fit=crop" 
                alt="Makeup" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent flex flex-col justify-end p-10">
                <h3 className="font-serif text-3xl text-white mb-2">Makeup</h3>
                <span className="text-cream text-sm uppercase tracking-widest flex items-center group-hover:text-gold transition-colors">
                  Shop Now <ArrowRight size={16} className="ml-2" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="py-20 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-16">Why Shop With Hina's</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-charcoal-light flex items-center justify-center mb-6 text-gold">
                <ShieldCheck size={32} />
              </div>
              <h3 className="font-serif text-xl mb-3">100% Authentic</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                We guarantee the authenticity of every product we sell. Sourced directly from authorized distributors.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-charcoal-light flex items-center justify-center mb-6 text-gold">
                <Tag size={32} />
              </div>
              <h3 className="font-serif text-xl mb-3">Best Prices</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                Enjoy premium imported cosmetics at the most competitive prices in Karachi.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-charcoal-light flex items-center justify-center mb-6 text-gold">
                <Truck size={32} />
              </div>
              <h3 className="font-serif text-xl mb-3">Fast Delivery</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                Quick and secure delivery across Karachi. Free shipping on orders over Rs. 10,000.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
