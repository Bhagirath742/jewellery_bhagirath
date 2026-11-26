import React, { useState, useMemo } from 'react';
import { 
  SlidersHorizontal, ChevronDown, Check, X, Grid, LayoutGrid 
} from 'lucide-react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/product/ProductCard';

export const Collection = ({ products = [] }) => {
  const { symbol, exchangeRate } = useSelector(state => state.currency);

  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedMetal, setSelectedMetal] = useState('all');
  const [selectedPlating, setSelectedPlating] = useState('all');
  const [maxPrice, setMaxPrice] = useState(15000);
  const [sortBy, setSortBy] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [isWideGrid, setIsWideGrid] = useState(false);

  // Dynamic Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      if (selectedGender !== 'all' && item.gender !== selectedGender) return false;
      if (selectedMetal !== 'all' && item.metal !== selectedMetal) return false;
      if (selectedPlating !== 'all' && !item.availablePlatings?.includes(selectedPlating)) return false;
      if (item.price > maxPrice) return false;
      if (inStockOnly && item.stock <= 0) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_low_high') return a.price - b.price;
      if (sortBy === 'price_high_low') return b.price - a.price;
      if (sortBy === 'a_z') return a.title.localeCompare(b.title);
      if (sortBy === 'z_a') return b.title.localeCompare(a.title);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedGender, selectedMetal, selectedPlating, maxPrice, inStockOnly, sortBy]);

  const clearAllFilters = () => {
    setSelectedGender('all');
    setSelectedMetal('all');
    setSelectedPlating('all');
    setMaxPrice(15000);
    setInStockOnly(false);
  };

  const hasActiveFilters = selectedGender !== 'all' || selectedMetal !== 'all' || selectedPlating !== 'all' || inStockOnly || maxPrice < 15000;

  return (
    <div className="min-h-screen bg-brand-cream pb-24">
      
      {/* Banner / Header */}
      <div className="bg-brand-sand/70 border-b border-brand-border py-12 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-serif font-normal text-brand-dark tracking-wide">
          Fine Jewellery Collection
        </h1>
        <p className="text-xs text-brand-muted mt-2 max-w-xl mx-auto leading-relaxed">
          Artisan-crafted 925 sterling silver, hallmarked authentic gold finishes, and heirloom-certified gems.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Controls Bar: Item count, Filter toggle on mobile, Sort Dropdown, Grid toggle */}
        <div className="flex flex-wrap items-center justify-between pb-6 border-b border-brand-border gap-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowMobileFilter(!showMobileFilter)}
              className="lg:hidden flex items-center space-x-2 px-3 py-2 border border-brand-border rounded text-xs font-medium text-brand-dark bg-white"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <span className="text-xs text-brand-muted tracking-wide font-light">
              Showing <strong className="font-semibold text-brand-dark">{filteredProducts.length}</strong> creations
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Sort Selector */}
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-brand-muted hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-brand-border text-xs rounded px-3 py-1.5 focus:outline-none focus:border-brand-accent cursor-pointer"
              >
                <option value="featured">Featured / Curated</option>
                <option value="price_low_high">Price: Low to High</option>
                <option value="price_high_low">Price: High to Low</option>
                <option value="a_z">Alphabetical: A - Z</option>
                <option value="z_a">Alphabetical: Z - A</option>
              </select>
            </div>

            {/* Grid Toggle (Desktop) */}
            <div className="hidden sm:flex items-center border border-brand-border rounded overflow-hidden">
              <button 
                onClick={() => setIsWideGrid(false)} 
                className={`p-1.5 ${!isWideGrid ? 'bg-brand-primary text-white' : 'bg-white text-brand-muted'}`}
                title="4 Columns"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsWideGrid(true)} 
                className={`p-1.5 ${isWideGrid ? 'bg-brand-primary text-white' : 'bg-white text-brand-muted'}`}
                title="3 Columns"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="text-[11px] text-brand-muted">Active:</span>
            {selectedGender !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-brand-border px-2.5 py-1 rounded text-[11px] capitalize">
                Gender: {selectedGender}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedGender('all')} />
              </span>
            )}
            {selectedPlating !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-white border border-brand-border px-2.5 py-1 rounded text-[11px]">
                Plating: {selectedPlating}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedPlating('all')} />
              </span>
            )}
            {inStockOnly && (
              <span className="inline-flex items-center gap-1 bg-white border border-brand-border px-2.5 py-1 rounded text-[11px]">
                In Stock Only
                <X className="w-3 h-3 cursor-pointer" onClick={() => setInStockOnly(false)} />
              </span>
            )}
            <button 
              onClick={clearAllFilters}
              className="text-[11px] text-brand-accent hover:underline font-semibold ml-2"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Grid: Sidebar + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          
          {/* Filters Sidebar */}
          <aside className={`lg:col-span-3 space-y-6 ${showMobileFilter ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-5 rounded border border-brand-border space-y-6">
              
              {/* Category / Gender */}
              <div>
                <h4 className="font-serif font-bold text-xs uppercase tracking-luxury text-brand-dark mb-3">Gender / Collection</h4>
                <div className="space-y-2 text-xs">
                  {['all', 'women', 'men', 'kids'].map((g) => (
                    <label key={g} className="flex items-center space-x-2 cursor-pointer capitalize">
                      <input 
                        type="radio" 
                        name="gender" 
                        checked={selectedGender === g} 
                        onChange={() => setSelectedGender(g)} 
                        className="text-brand-accent focus:ring-0" 
                      />
                      <span>{g === 'all' ? 'All Collections' : g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Plating Options */}
              <div className="border-t border-brand-border/60 pt-4">
                <h4 className="font-serif font-bold text-xs uppercase tracking-luxury text-brand-dark mb-3">Plating & Finish</h4>
                <div className="space-y-2 text-xs">
                  {['all', 'Yellow Gold', 'Rose Gold', 'Rhodium White'].map((p) => (
                    <label key={p} className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="plating" 
                        checked={selectedPlating === p} 
                        onChange={() => setSelectedPlating(p)} 
                        className="text-brand-accent focus:ring-0" 
                      />
                      <span>{p === 'all' ? 'All Platings' : p}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="border-t border-brand-border/60 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-serif font-bold text-xs uppercase tracking-luxury text-brand-dark">Price Range</h4>
                  <span className="text-xs font-semibold text-brand-dark">{symbol}{Math.round(maxPrice * exchangeRate)}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="15000" 
                  step="500" 
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(Number(e.target.value))} 
                  className="w-full accent-brand-accent cursor-pointer" 
                />
              </div>

              {/* Availability */}
              <div className="border-t border-brand-border/60 pt-4">
                <label className="flex items-center space-x-2 text-xs cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={inStockOnly} 
                    onChange={(e) => setInStockOnly(e.target.checked)} 
                    className="rounded text-brand-accent focus:ring-0" 
                  />
                  <span>Exclude Out of Stock</span>
                </label>
              </div>

            </div>
          </aside>

          {/* Product Grid (2 cols mobile, 3/4 cols desktop) */}
          <main className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded p-12 text-center border border-brand-border space-y-3">
                <h3 className="font-serif text-lg text-brand-dark">No pieces match your filter criteria</h3>
                <p className="text-xs text-brand-muted">Try clearing some of your filters or broadening your search range.</p>
                <button 
                  onClick={clearAllFilters} 
                  className="mt-2 px-4 py-2 bg-brand-primary text-white text-xs font-semibold uppercase tracking-luxury rounded"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className={`grid grid-cols-2 ${isWideGrid ? 'md:grid-cols-3' : 'md:grid-cols-3 xl:grid-cols-4'} gap-4 sm:gap-6`}>
                {filteredProducts.map(product => (
                  <ProductCard key={product._id || product.slug} product={product} />
                ))}
              </div>
            )}
          </main>

        </div>

      </div>
    </div>
  );
};

export default Collection;
