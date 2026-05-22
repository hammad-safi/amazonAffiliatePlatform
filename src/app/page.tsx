"use client";

import React, { useState, useMemo } from 'react';
import TopNavBar from '@/components/TopNavBar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useApp } from '@/context/AppContext';

export default function StorefrontHome() {
  const { products, categories, activeCategory, setActiveCategory, searchQuery } = useApp();
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'price-asc' | 'price-desc'>('latest');
  const [visibleCount, setVisibleCount] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);

  // Filter and Sort Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch =
          searchQuery === '' ||
          product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'popular') return (b.reviewsCount || 0) - (a.reviewsCount || 0);
        // Default to latest (reverse ID / insertion order in our mock data)
        return products.indexOf(a) - products.indexOf(b);
      });
  }, [products, activeCategory, searchQuery, sortBy]);

  // Paginated Products for simulated infinite scroll
  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const hasMore = filteredProducts.length > displayedProducts.length;

  const handleLoadMore = () => {
    if (loadingMore) return;
    setLoadingMore(true);
    // Simulate loading for 1.2s to show premium animation
    setTimeout(() => {
      setVisibleCount(prev => prev + 3);
      setLoadingMore(false);
    }, 1200);
  };

  const handleSortToggle = () => {
    if (sortBy === 'price-asc') setSortBy('price-desc');
    else if (sortBy === 'price-desc') setSortBy('latest');
    else setSortBy('price-asc');
  };

  return (
    <>
      <TopNavBar />
      
      {/* Category Filter Sticky Section */}
      <section className="sticky top-[72px] z-40 bg-background/95 dark:bg-inverse-surface/95 backdrop-blur-md border-b border-outline-variant/10 dark:border-white/5 py-4 transition-colors duration-300">
        <div className="max-w-container-max mx-auto px-gutter overflow-x-auto no-scrollbar flex items-center gap-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-label-caps text-label-caps whitespace-nowrap cursor-pointer transition-all duration-300 ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-md dark:bg-primary-fixed dark:text-on-primary-fixed'
                    : 'bg-surface-container hover:bg-surface-container-high dark:bg-white/5 dark:hover:bg-white/10 text-on-surface-variant dark:text-surface-variant'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sort Section */}
      <section className="bg-background dark:bg-inverse-surface py-2 border-b border-outline-variant/5 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-container-max mx-auto px-gutter flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-label-caps font-label-caps text-on-surface-variant/60 dark:text-surface-variant/60 uppercase">
              Sort by:
            </span>
            <div className="flex gap-4">
              <button
                onClick={() => setSortBy('latest')}
                className={`text-body-md font-semibold cursor-pointer transition-colors ${
                  sortBy === 'latest' ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface-variant dark:text-surface-variant hover:text-on-surface'
                }`}
              >
                Latest
              </button>
              <button
                onClick={() => setSortBy('popular')}
                className={`text-body-md font-semibold cursor-pointer transition-colors ${
                  sortBy === 'popular' ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface-variant dark:text-surface-variant hover:text-on-surface'
                }`}
              >
                Popular
              </button>
              <button
                onClick={handleSortToggle}
                className={`text-body-md font-semibold cursor-pointer flex items-center gap-1 transition-colors ${
                  sortBy.startsWith('price') ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface-variant dark:text-surface-variant hover:text-on-surface'
                }`}
              >
                Price
                <span className="material-symbols-outlined text-[18px]">
                  {sortBy === 'price-asc' ? 'arrow_upward' : sortBy === 'price-desc' ? 'arrow_downward' : 'unfold_more'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <main className="flex-grow max-w-container-max mx-auto px-gutter py-section-padding-desktop w-full">
        {/* Empty state if search returns nothing */}
        {displayedProducts.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center justify-center">
            <span className="material-symbols-outlined text-[72px] text-on-surface-variant/30 mb-4">search_off</span>
            <h3 className="text-headline-md font-semibold mb-2">No matching products found</h3>
            <p className="text-on-surface-variant">Try refining your search terms or selecting another category.</p>
          </div>
        )}

        {/* Product Card Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Infinite Scroll / Skeleton Indicator */}
        {hasMore && (
          <div className="mt-16 flex flex-col items-center">
            {loadingMore ? (
              <>
                {/* Visual Skeleton Loading Cards during load */}
                <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-8 opacity-40 mb-12">
                  <div className="rounded-2xl border border-outline-variant/10 dark:border-white/5 overflow-hidden">
                    <div className="h-[320px] skeleton"></div>
                    <div className="p-8 space-y-4 bg-surface dark:bg-white/5">
                      <div className="h-6 w-2/3 skeleton rounded"></div>
                      <div className="h-4 w-full skeleton rounded"></div>
                      <div className="h-12 w-full skeleton rounded-xl"></div>
                    </div>
                  </div>
                  <div className="hidden md:block rounded-2xl border border-outline-variant/10 dark:border-white/5 overflow-hidden">
                    <div className="h-[320px] skeleton"></div>
                    <div className="p-8 space-y-4 bg-surface dark:bg-white/5">
                      <div className="h-6 w-2/3 skeleton rounded"></div>
                      <div className="h-4 w-full skeleton rounded"></div>
                      <div className="h-12 w-full skeleton rounded-xl"></div>
                    </div>
                  </div>
                  <div className="hidden lg:block rounded-2xl border border-outline-variant/10 dark:border-white/5 overflow-hidden">
                    <div className="h-[320px] skeleton"></div>
                    <div className="p-8 space-y-4 bg-surface dark:bg-white/5">
                      <div className="h-6 w-2/3 skeleton rounded"></div>
                      <div className="h-4 w-full skeleton rounded"></div>
                      <div className="h-12 w-full skeleton rounded-xl"></div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary dark:bg-primary-fixed-dim animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-primary dark:bg-primary-fixed-dim animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-primary dark:bg-primary-fixed-dim animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                  </div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant">Discovering precision gear...</p>
                </div>
              </>
            ) : (
              <button
                onClick={handleLoadMore}
                className="px-8 py-4 rounded-xl border border-primary text-primary hover:bg-primary/5 dark:border-primary-fixed-dim dark:text-primary-fixed-dim font-bold cursor-pointer transition-all active:scale-95"
              >
                Load More Products
              </button>
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
