import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, MessageCircle } from 'lucide-react';
import { products } from '../data/products';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  const filteredSuggestions = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      {/* Top Bar */}
      <div className="bg-charcoal text-cream text-xs py-2 text-center tracking-widest uppercase">
        Free shipping on orders over Rs. 10,000 | Authentic Imported Products
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-charcoal hover:text-gold transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
              <Link to="/" className="font-serif text-2xl md:text-3xl font-semibold tracking-tight text-charcoal">
                Hina's <span className="text-gold italic">Cosmetics</span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-sm font-medium hover:text-gold transition-colors uppercase tracking-wider">Home</Link>
              <Link to="/shop" className="text-sm font-medium hover:text-gold transition-colors uppercase tracking-wider">Shop</Link>
              <Link to="/contact" className="text-sm font-medium hover:text-gold transition-colors uppercase tracking-wider">Contact</Link>
            </nav>

            {/* Search & Cart */}
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="relative hidden md:block">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    className="w-64 bg-transparent border-b border-charcoal/30 py-1 pl-8 pr-4 text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                  <Search size={16} className="absolute left-0 top-1.5 text-charcoal/50" />
                </form>
                
                {/* Search Suggestions */}
                {showSuggestions && searchQuery && (
                  <div className="absolute top-full mt-2 w-full bg-white shadow-xl border border-gold/10 rounded-sm overflow-hidden z-50">
                    {filteredSuggestions.length > 0 ? (
                      <ul>
                        {filteredSuggestions.map(product => (
                          <li key={product.id}>
                            <Link 
                              to={`/product/${product.id}`}
                              className="flex items-center px-4 py-3 hover:bg-cream transition-colors border-b border-cream last:border-0"
                              onClick={() => setShowSuggestions(false)}
                            >
                              <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-sm mr-3" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium truncate">{product.name}</span>
                                <span className="text-[10px] text-charcoal-light">{product.brand}</span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="px-4 py-3 text-xs text-charcoal-light">No products found.</div>
                    )}
                  </div>
                )}
              </div>
              <Link to="/shop" className="text-charcoal hover:text-gold transition-colors">
                <ShoppingBag size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-cream border-t border-gold/20 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <form onSubmit={handleSearch} className="relative mb-4 mt-2">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-charcoal/20 rounded-sm py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-gold"
                />
                <Search size={18} className="absolute left-3 top-2.5 text-charcoal/50" />
              </form>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-white hover:text-gold uppercase tracking-wider">Home</Link>
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-white hover:text-gold uppercase tracking-wider">Shop</Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium hover:bg-white hover:text-gold uppercase tracking-wider">Contact</Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-cream pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl mb-4">Hina's <span className="text-gold italic">Cosmetics</span></h3>
              <p className="text-sm text-cream/70 leading-relaxed max-w-xs">
                Karachi's premier destination for authentic, imported luxury cosmetics, skincare, and haircare products.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-4 text-gold">Quick Links</h4>
              <ul className="space-y-2 text-sm text-cream/70">
                <li><Link to="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
                <li><Link to="/shop?category=Skin" className="hover:text-white transition-colors">Skincare</Link></li>
                <li><Link to="/shop?category=Makeup" className="hover:text-white transition-colors">Makeup</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-4 text-gold">Visit Us</h4>
              <address className="not-italic text-sm text-cream/70 space-y-2">
                <p>123 Luxury Avenue, Clifton</p>
                <p>Karachi, Pakistan</p>
                <p className="pt-2">Mon - Sat: 11:00 AM - 9:00 PM</p>
                <p>Sun: Closed</p>
              </address>
            </div>
          </div>
          <div className="border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/50">
            <p>&copy; {new Date().getFullYear()} Hina's Cosmetics. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Authenticity Guaranteed</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Widget */}
      <a 
        href="https://wa.me/923000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
