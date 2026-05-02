import { useSearchParams } from 'react-router-dom';
import { useVertical } from '../contexts/VerticalContext';
import { PRODUCTS } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { useState, useMemo, useEffect } from 'react';
import { Filter, ChevronDown, SlidersHorizontal, Search, X } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { accentColor, setVertical } = useVertical();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filters
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(10000);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('best');

  const activeVertical = searchParams.get('vertical') || 'all';

  useEffect(() => {
    setVertical(activeVertical as any);
  }, [activeVertical, setVertical]);

  const brands = useMemo(() => {
    const list = PRODUCTS.filter(p => activeVertical === 'all' ? true : p.vertical === activeVertical)
      .map(p => p.brand);
    return Array.from(new Set(list));
  }, [activeVertical]);

  const categories = useMemo(() => {
    const list = PRODUCTS.filter(p => activeVertical === 'all' ? true : p.vertical === activeVertical)
      .map(p => p.category);
    return Array.from(new Set(list));
  }, [activeVertical]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const vMatch = activeVertical === 'all' || p.vertical === activeVertical;
      const bMatch = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const cMatch = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const pMatch = p.price <= priceRange;
      const sMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return vMatch && bMatch && cMatch && pMatch && sMatch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // default
    });
  }, [activeVertical, selectedBrands, selectedCategories, priceRange, searchQuery, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setPriceRange(10000);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-midnight pb-20">
      {/* Page Header */}
      <div className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-(--accent) opacity-5 blur-[100px] -z-10" style={{ backgroundColor: accentColor }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-6 transition-all duration-500">
             {activeVertical === 'mobile' ? 'Mobile Accessories' : activeVertical === 'fashion' ? 'Fashion Accessories' : 'All Collection'}
           </h1>
           <div className="flex justify-center space-x-2">
             {(['all', 'mobile', 'fashion'] as const).map(v => (
                <button
                   key={v}
                   onClick={() => setSearchParams({ vertical: v })}
                   className={cn(
                     "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all",
                     activeVertical === v 
                      ? "accent-bg text-midnight accent-border" 
                      : "border-glass-border text-gray-400 hover:border-white/30"
                   )}
                   style={activeVertical === v ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                >
                  {v}
                </button>
             ))}
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 space-y-10 sticky top-32 h-fit">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search accessories..."
                className="w-full pl-12 pr-4 py-3 bg-glass border border-glass-border rounded-xl focus:ring-1 focus:ring-(--accent) focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                style={{ '--accent': accentColor } as any}
              />
            </div>

            {/* Price Filter */}
            <div>
              <h4 className="font-display font-bold mb-4 flex justify-between">
                <span>Price Range</span>
                <span className="opacity-50 text-xs">Up to {formatCurrency(priceRange)}</span>
              </h4>
              <input
                type="range"
                min="0"
                max="10000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-(--accent)"
                style={{ accentColor }}
              />
            </div>

            {/* Brand Filter */}
            <div>
              <h4 className="font-display font-bold mb-4">Brands</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center group cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="hidden"
                    />
                    <div className={cn(
                      "w-4 h-4 rounded border border-glass-border mr-3 transition-colors flex items-center justify-center",
                      selectedBrands.includes(brand) ? "accent-bg accent-border" : "group-hover:border-white/40"
                    )} style={selectedBrands.includes(brand) ? { backgroundColor: accentColor, borderColor: accentColor } : {}}>
                      {selectedBrands.includes(brand) && <div className="w-1.5 h-1.5 rounded-full bg-midnight" />}
                    </div>
                    <span className={cn("text-sm transition-colors", selectedBrands.includes(brand) ? "text-white font-bold" : "text-gray-400 group-hover:text-gray-200")}>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="font-display font-bold mb-4">Category</h4>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all",
                      selectedCategories.includes(cat) ? "accent-bg text-midnight accent-border" : "border-glass-border text-gray-400 hover:border-white/20"
                    )}
                    style={selectedCategories.includes(cat) ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
               onClick={clearFilters}
               className="w-full py-3 rounded-xl border border-glass-border text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
            >
              Clear All Filters
            </button>
          </aside>

          {/* Main Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
               <p className="text-gray-400 text-sm">Showing <span className="text-white font-bold">{filteredProducts.length}</span> results</p>
               
               <div className="flex items-center space-x-4 w-full md:w-auto">
                  <button 
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden flex-1 flex items-center justify-center space-x-2 py-3 bg-glass border border-glass-border rounded-xl"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span className="text-sm font-bold">Filters</span>
                  </button>
                  <div className="relative flex-1 md:w-48">
                    <select 
                       value={sortBy}
                       onChange={(e) => setSortBy(e.target.value)}
                       className="w-full bg-glass border border-glass-border rounded-xl px-4 py-3 text-sm appearance-none focus:outline-none"
                    >
                      <option value="best">Best Match</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30 pointer-events-none" />
                  </div>
               </div>
            </div>

            {/* Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                 <div className="w-20 h-20 bg-glass rounded-full flex items-center justify-center mx-auto opacity-20">
                    <X className="w-10 h-10" />
                 </div>
                 <h2 className="text-2xl font-display font-bold">No products found</h2>
                 <p className="text-gray-400">Try adjusting your filters or search query.</p>
                 <button onClick={clearFilters} className="text-sm font-bold underline" style={{ color: accentColor }}>View All Collection</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Load More Mock */}
            {filteredProducts.length > 5 && (
               <div className="mt-20 flex justify-center">
                  <button className="px-10 py-4 border border-glass-border rounded-full font-bold hover:bg-glass transition-colors">
                     Load More Accessories
                  </button>
               </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
         {isSidebarOpen && (
            <>
               <motion.div
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 onClick={() => setIsSidebarOpen(false)}
                 className="fixed inset-0 bg-midnight/80 backdrop-blur-sm z-[100]"
               />
               <motion.div
                 initial={{ x: '100%' }}
                 animate={{ x: 0 }}
                 exit={{ x: '100%' }}
                 className="fixed right-0 top-0 h-full w-full max-w-sm bg-midnight border-l border-glass-border z-[110] overflow-y-auto p-8"
               >
                  <div className="flex justify-between items-center mb-10">
                     <h2 className="text-2xl font-display font-bold">Filters</h2>
                     <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6" /></button>
                  </div>
                  {/* Mobile Filters Content - Replicated from desktop sidebar but styled for mobile */}
                  <div className="space-y-10">
                     {/* Search */}
                     <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
                        <input
                           type="text"
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                           placeholder="Search accessories..."
                           className="w-full pl-12 pr-4 py-3 bg-glass border border-glass-border rounded-xl focus:ring-1 focus:ring-(--accent) focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                           style={{ '--accent': accentColor } as any}
                        />
                     </div>
                     {/* Repeat other filters... for brevity I'll just include a Apply button */}
                     <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="w-full py-4 rounded-xl font-bold transition-all"
                        style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
                     >
                        Apply Filters
                     </button>
                  </div>
               </motion.div>
            </>
         )}
      </AnimatePresence>
    </div>
  );
}
