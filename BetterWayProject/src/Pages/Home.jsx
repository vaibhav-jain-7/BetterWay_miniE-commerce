import React, { useState, useMemo } from 'react';
import { useStore } from '../Store.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Navbar from '../components/NavBar.jsx';

const Home = () => {
  const { products, loading, addToCart, cart } = useStore();

  // Local state for filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // Derive unique categories for the filter
  const categories = useMemo(() => {
    return ['All', ...new Set(products.map((p) => p.category))];
  }, [products]);

  // Logic: Combined Search + Category + Sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search Filter
    if (searchTerm) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Sort Logic
    if (sortOrder === 'lowToHigh') result.sort((a, b) => a.price - b.price);
    if (sortOrder === 'highToLow') result.sort((a, b) => b.price - a.price);

    return result;
  }, [products, searchTerm, selectedCategory, sortOrder]);

  // Reset Function
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortOrder('default');
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading Experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar cartCount={cart.length} />

      <main className="mx-auto max-w-[1400px] px-6 py-12">
        {/* hero*/}
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
            Curated Collection<span className="text-indigo-600">.</span>
          </h1>
          <p className="text-slate-500 font-medium">Explore our range of premium essentials designed for modern living.</p>
        </div>

        {/*filter bar */}
        <div className="sticky top-24 z-40 mb-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm backdrop-blur-xl">
          
          <div className="flex flex-1 min-w-[300px] items-center gap-4">
            {/* search input*/}
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchTerm}
                placeholder="Search products..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* category */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 focus:outline-none cursor-pointer hover:bg-slate-100 transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {/*sort*/}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 focus:outline-none cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <option value="default">Sort: Recommended</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>

            {/*clear option*/}
            {(searchTerm || selectedCategory !== 'All' || sortOrder !== 'default') && (
              <button 
                onClick={clearFilters}
                className="px-4 py-2 text-xs font-black text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* item */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-32 rounded-3xl border-2 border-dashed border-slate-100">
            <div className="rounded-full bg-slate-50 p-6 mb-4">
              <svg className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">No matches found</h3>
            <p className="text-slate-500 text-sm">Try adjusting your filters or search terms.</p>
            <button 
              onClick={clearFilters}
              className="mt-6 text-sm font-bold text-indigo-600 underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </main>

      {/*footer*/}
      <footer className="border-t border-slate-100 py-12 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
          © 2026 LUXE STORE — Premium Experience
        </p>
      </footer>
    </div>
  );
};

export default Home;