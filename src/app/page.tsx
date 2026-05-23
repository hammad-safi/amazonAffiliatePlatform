
"use client";

import React, { useState, useMemo } from 'react';
import TopNavBar from '@/components/TopNavBar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useApp } from '@/context/AppContext';

type SortKey = 'latest' | 'popular' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'latest',     label: 'Latest'  },
  { key: 'popular',    label: 'Popular' },
  { key: 'price-asc',  label: 'Price ↑' },
  { key: 'price-desc', label: 'Price ↓' },
];

const PAGE_SIZE = 6;

export default function StorefrontHome() {
  const { products, categories, activeCategory, setActiveCategory, searchQuery, loading } = useApp();
  const [sortBy, setSortBy] = useState<SortKey>('latest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchCat  = activeCategory === 'all' || p.category === activeCategory;
        const matchSearch =
          searchQuery === '' ||
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchCat && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc')  return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'popular')    return (b.reviewsCount || 0) - (a.reviewsCount || 0);
        return products.indexOf(a) - products.indexOf(b);
      });
  }, [products, activeCategory, searchQuery, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = filteredProducts.length > displayedProducts.length;

  const handleLoadMore = () => {
    if (loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 3);
      setLoadingMore(false);
    }, 1000);
  };

  /* ─────────── Skeleton Card ─────────── */
  const SkeletonCard = () => (
    <div className="rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-zinc-950dark:bg-zinc-950/[0.04]">
      <div className="aspect-[4/3] skeleton dark:bg-zinc-950/[0.08]" />
      <div className="p-3 sm:p-4 space-y-3">
        <div className="h-4 w-3/4 skeleton dark:bg-zinc-950/[0.08] rounded" />
        <div className="h-3 w-full skeleton dark:bg-zinc-950/[0.08] rounded" />
        <div className="h-9 w-full skeleton dark:bg-zinc-950/[0.08] rounded-lg" />
        <div className="h-8 w-full skeleton dark:bg-zinc-950/[0.08] rounded-lg" />
      </div>
    </div>
  );

  return (
    <>
      <TopNavBar />

      {/* ── Category Strip ── */}
      <section className="
        sticky top-[60px] sm:top-[72px] z-40
        bg-white/95 dark:bg-neutral-950/95
        backdrop-blur-md
        border-b border-black/[0.06] dark:border-white/[0.06]
      ">
        <div className="
          max-w-container-max mx-auto
          px-3 sm:px-gutter
          py-2.5 sm:py-3
          overflow-x-auto no-scrollbar
          flex items-center gap-2
        ">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`
                  px-3.5 sm:px-5 py-1.5 rounded-full
                  text-[11px] sm:text-xs font-semibold uppercase tracking-wide
                  whitespace-nowrap cursor-pointer
                  transition-all duration-200 active:scale-95
                  ${isActive
                    ? 'bg-neutral-900 text-white dark:bg-zinc-950 dark:text-whiteshadow-sm'
                    : 'bg-neutral-100 dark:bg-zinc-900dark:bg-zinc-950/[0.06] text-neutral-500 dark:text-zinc-400 hover:bg-neutral-200 dark:hover:bg-white dark:bg-zinc-950/[0.1]'
                  }
                `}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Sort + Results Count Bar ── */}
      <section className="
        bg-white dark:bg-zinc-950dark:bg-neutral-950
        border-b border-black/[0.05] dark:border-white/[0.05]
      ">
        <div className="
          max-w-container-max mx-auto
          px-3 sm:px-gutter
          py-2 sm:py-2.5
          flex items-center justify-between gap-3
        ">
          {/* Results label */}
          {!loading && (
            <span className="text-[11px] text-neutral-400 dark:text-white/30 font-medium tabular-nums">
              {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''}
            </span>
          )}

          {/* Sort pills */}
          <div className="flex items-center gap-1 ml-auto">
            {SORT_OPTIONS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => { setSortBy(key); setVisibleCount(PAGE_SIZE); }}
                className={`
                  px-2.5 py-1 rounded-md cursor-pointer
                  text-[11px] sm:text-xs font-semibold
                  transition-all duration-150 active:scale-95
                  ${sortBy === key
                    ? 'bg-neutral-900 text-white dark:bg-zinc-950 dark:text-white'
                    : 'text-neutral-500 dark:text-zinc-400 hover:text-neutral-700 dark:hover:text-white/70'
                  }
                `}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Grid ── */}
      <main className="
        flex-grow w-full
        max-w-container-max mx-auto
        px-3 sm:px-gutter
        py-4 sm:py-6 md:py-section-padding-desktop
      ">

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && displayedProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
            <span className="material-symbols-outlined text-[56px] text-neutral-300 dark:text-white/20">
              search_off
            </span>
            <p className="text-base font-semibold text-neutral-700 dark:text-white/70">
              No products found
            </p>
            <p className="text-sm text-neutral-400 dark:text-white/30 max-w-xs">
              Try a different search term or category.
            </p>
          </div>
        )}

        {/* Product grid */}
        {!loading && displayedProducts.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Load More */}
        {!loading && hasMore && (
          <div className="mt-8 sm:mt-12 flex flex-col items-center gap-4">

            {/* Loading skeleton row */}
            {loadingMore && (
              <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 opacity-50">
                <SkeletonCard />
                <SkeletonCard />
                <div className="hidden md:block"><SkeletonCard /></div>
              </div>
            )}

            {/* Button or spinner */}
            {loadingMore ? (
              <div className="flex items-center gap-2 py-3">
                <div className="w-2 h-2 rounded-full bg-neutral-400 dark:bg-zinc-950/30 animate-bounce [animation-delay:0.0s]" />
                <div className="w-2 h-2 rounded-full bg-neutral-400 dark:bg-zinc-950/30 animate-bounce [animation-delay:0.15s]" />
                <div className="w-2 h-2 rounded-full bg-neutral-400 dark:bg-zinc-950/30 animate-bounce [animation-delay:0.3s]" />
              </div>
            ) : (
              <button
                onClick={handleLoadMore}
                className="
                  px-6 py-3 rounded-xl
                  text-sm font-semibold
                  border border-black/[0.12] dark:border-white/[0.12]
                  text-neutral-700 dark:text-white/70
                  hover:bg-neutral-50 dark:hover:bg-neutral-900
                  hover:border-black/[0.2] dark:hover:border-white/[0.2]
                  active:scale-[0.98]
                  transition-all duration-200
                  cursor-pointer
                "
              >
                Load more
              </button>
            )}

          </div>
        )}
      </main>

      <Footer />
    </>
  );
}