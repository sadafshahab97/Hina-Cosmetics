import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceSort, setPriceSort] = useState('default');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ['All', 'Makeup', 'Skin', 'Hair'];
  const brands = ['All', ...Array.from(new Set(products.map(p => p.brand)))];

  const filteredProducts = useMemo(() => {
    let result = products;

    if (initialSearch) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(initialSearch.toLowerCase()) ||
        p.brand.toLowerCase().includes(initialSearch.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }

    if (priceSort === 'low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (priceSort === 'high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, selectedBrand, priceSort, initialSearch]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceSort('default');
    if (initialSearch) {
      searchParams.delete('search');
      setSearchParams(searchParams);
    }
  };

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">The Collection</h1>
          <p className="text-charcoal-light text-sm max-w-2xl mx-auto">
            {initialSearch 
              ? `Search results for "${initialSearch}"`
              : 'Explore our curated selection of premium cosmetics and skincare.'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex justify-between items-center bg-white p-4 border border-gold/20">
            <span className="font-medium uppercase tracking-wider text-sm">Filters</span>
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="text-charcoal">
              <Filter size={20} />
            </button>
          </div>

          {/* Filters Sidebar */}
          <aside className={`lg:w-1/4 ${isFilterOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-white p-6 border border-gold/10 sticky top-28">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-cream">
                <h2 className="font-serif text-xl">Filters</h2>
                {(selectedCategory !== 'All' || selectedBrand !== 'All' || priceSort !== 'default' || initialSearch) && (
                  <button onClick={clearFilters} className="text-xs text-gold hover:text-charcoal underline underline-offset-2">
                    Clear All
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Category</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category" 
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="hidden"
                      />
                      <span className={`w-4 h-4 border flex-shrink-0 mr-3 flex items-center justify-center transition-colors ${
                        selectedCategory === category ? 'border-gold bg-gold' : 'border-charcoal/30 group-hover:border-gold'
                      }`}>
                        {selectedCategory === category && <span className="w-2 h-2 bg-white"></span>}
                      </span>
                      <span className={`text-sm ${selectedCategory === category ? 'text-charcoal font-medium' : 'text-charcoal-light group-hover:text-charcoal'}`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Brand</h3>
                <div className="space-y-2">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center cursor-pointer group">
                      <input 
                        type="radio" 
                        name="brand" 
                        value={brand}
                        checked={selectedBrand === brand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="hidden"
                      />
                      <span className={`w-4 h-4 border flex-shrink-0 mr-3 flex items-center justify-center transition-colors ${
                        selectedBrand === brand ? 'border-gold bg-gold' : 'border-charcoal/30 group-hover:border-gold'
                      }`}>
                        {selectedBrand === brand && <span className="w-2 h-2 bg-white"></span>}
                      </span>
                      <span className={`text-sm ${selectedBrand === brand ? 'text-charcoal font-medium' : 'text-charcoal-light group-hover:text-charcoal'}`}>
                        {brand}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Sort */}
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Sort By</h3>
                <div className="relative">
                  <select 
                    value={priceSort}
                    onChange={(e) => setPriceSort(e.target.value)}
                    className="w-full appearance-none bg-cream border border-charcoal/10 py-2 pl-3 pr-10 text-sm focus:outline-none focus:border-gold rounded-none"
                  >
                    <option value="default">Featured</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-2.5 text-charcoal/50 pointer-events-none" />
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:w-3/4">
            <div className="mb-6 flex justify-between items-center text-sm text-charcoal-light">
              <span>Showing {filteredProducts.length} results</span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 text-center border border-gold/10">
                <h3 className="font-serif text-2xl mb-2">No products found</h3>
                <p className="text-charcoal-light text-sm mb-6">Try adjusting your filters or search criteria.</p>
                <button 
                  onClick={clearFilters}
                  className="bg-charcoal text-white px-6 py-3 text-sm uppercase tracking-wider hover:bg-gold transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
