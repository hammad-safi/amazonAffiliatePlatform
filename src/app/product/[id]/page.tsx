"use client";

import React, { use, useState, useMemo } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TopNavBar from '@/components/TopNavBar';
import Footer from '@/components/Footer';
import { useApp } from '@/context/AppContext';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { products, loading } = useApp();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  // Return skeleton while database hydrates
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-surface dark:bg-zinc-950 dark:text-zinc-100">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined animate-spin text-[48px] text-primary">sync</span>
          <p className="font-label-caps text-label-caps tracking-widest text-on-surface-variant">Loading Premium Gear...</p>
        </div>
      </div>
    );
  }

  // Retrieve the product
  const product = products.find(p => p.id === id);

  // Handle product not found
  if (!product) {
    notFound();
  }

  // Find related products (same category, excluding current product)
  const relatedProducts = useMemo(() => {
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  return (
    <>
      <TopNavBar />

      <main className="flex-grow max-w-container-max mx-auto px-gutter py-8 mt-[72px] w-full text-on-surface dark:text-inverse-on-surface transition-colors duration-300">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-12 text-on-surface-variant dark:text-surface-variant font-label-caps text-label-caps opacity-60">
          <Link href="/" className="hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <button className="hover:text-primary dark:hover:text-primary-fixed-dim transition-colors capitalize">
            {product.category}
          </button>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface dark:text-inverse-on-surface font-semibold truncate max-w-[200px]">
            {product.title}
          </span>
        </nav>

        {/* Product Hero Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-section-padding-desktop">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-6">
            <div className="flex-1 aspect-square glass-card rounded-xl overflow-hidden flex items-center justify-center p-12 relative bg-surface-container-low dark:bg-white/5">
              {product.images && product.images[selectedImageIdx] ? (
                <img
                  alt={product.title}
                  className="w-full h-full object-contain transition-all duration-500 hover:scale-105"
                  src={product.images[selectedImageIdx]}
                />
              ) : (
                <span className="material-symbols-outlined text-[64px] text-outline-variant">image</span>
              )}
            </div>
            
            {/* Gallery Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex md:flex-col gap-4 overflow-x-auto no-scrollbar justify-start">
                {product.images.map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-20 h-20 glass-card rounded-lg p-2 flex-shrink-0 cursor-pointer overflow-hidden transition-all ${
                      selectedImageIdx === idx
                        ? 'border-2 border-primary dark:border-primary-fixed-dim opacity-100'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img alt={`Thumb ${idx + 1}`} className="w-full h-full object-contain" src={image} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="mb-4">
              <span className="bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim px-3 py-1 rounded-md text-label-caps font-label-caps font-bold">
                {product.inStock ? 'NEW ARRIVAL' : 'OUT OF STOCK'}
              </span>
            </div>
            
            <h1 className="font-display-lg text-display-lg font-bold mb-4">
              {product.title}
            </h1>
            
            <p className="font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim mb-8">
              {product.tags.join(', ')}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-[32px] font-bold">${product.price.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-on-surface-variant dark:text-surface-variant line-through text-lg">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim">check_circle</span>
                <span className="text-on-surface-variant dark:text-surface-variant/80">{product.shortDescription}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim">check_circle</span>
                <span className="text-on-surface-variant dark:text-surface-variant/80">Affiliate Verified Premium Gear</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim">check_circle</span>
                <span className="text-on-surface-variant dark:text-surface-variant/80">Available immediately via affiliate link</span>
              </li>
            </ul>

            <div className="flex flex-col gap-4">
              <a
                href={product.amazonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-btn text-on-secondary-fixed py-4 rounded-xl font-bold text-body-lg flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                View on Amazon
                <span className="material-symbols-outlined">open_in_new</span>
              </a>
              <div className="flex items-center justify-center gap-2 text-label-caps font-label-caps text-tertiary dark:text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[16px]">inventory_2</span>
                In Stock & Ready to Ship
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Features & Specifications */}
        <section className="mb-section-padding-desktop border-t border-outline-variant/10 dark:border-white/5 pt-16">
          <div className="text-center mb-16">
            <h2 className="font-display-lg text-display-lg font-bold mb-4">Engineered for Visionaries</h2>
            <div className="w-24 h-1 bg-primary dark:bg-primary-fixed-dim mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="glass-card p-10 rounded-2xl text-center">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-[48px] mb-6">bolt</span>
              <h3 className="font-headline-md text-headline-md font-semibold mb-3">Architectural Integrity</h3>
              <p className="text-on-surface-variant dark:text-surface-variant/80">Precision engineering combined with high-grade premium components for ultimate longevity.</p>
            </div>
            <div className="glass-card p-10 rounded-2xl text-center">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-[48px] mb-6">workspace_premium</span>
              <h3 className="font-headline-md text-headline-md font-semibold mb-3">Uncompromising Performance</h3>
              <p className="text-on-surface-variant dark:text-surface-variant/80">Designed specifically for maximum efficiency, handling heavy technical workloads with ease.</p>
            </div>
            <div className="glass-card p-10 rounded-2xl text-center">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-[48px] mb-6">brush</span>
              <h3 className="font-headline-md text-headline-md font-semibold mb-3">Aesthetic Perfection</h3>
              <p className="text-on-surface-variant dark:text-surface-variant/80">Striking a careful balance between minimal forms and maximum capability.</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Specs Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="px-8 py-6 border-b border-on-surface/5 dark:border-white/5 bg-on-surface/5 dark:bg-white/5">
                <h3 className="font-headline-md text-headline-md font-bold">Technical Specifications</h3>
              </div>
              <table className="w-full text-left">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <tr key={idx} className="border-b border-on-surface/5 dark:border-white/5">
                      <td className="px-8 py-4 font-bold text-on-surface-variant dark:text-surface-variant">{key}</td>
                      <td className="px-8 py-4">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pros & Cons */}
            <div className="space-y-6">
              {product.advantages && product.advantages.length > 0 && (
                <div className="bg-tertiary-container/10 border border-tertiary-container/30 dark:border-tertiary-fixed-dim/20 rounded-2xl p-8">
                  <h3 className="font-headline-md text-headline-md font-bold text-tertiary dark:text-tertiary-fixed-dim flex items-center gap-2 mb-6">
                    <span className="material-symbols-outlined">thumb_up</span>
                    Advantages
                  </h3>
                  <ul className="space-y-3">
                    {product.advantages.map((adv, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-tertiary dark:bg-tertiary-fixed-dim"></span>
                        {adv}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.considerations && product.considerations.length > 0 && (
                <div className="bg-error-container/5 border border-error-container/20 rounded-2xl p-8">
                  <h3 className="font-headline-md text-headline-md font-bold text-error flex items-center gap-2 mb-6">
                    <span className="material-symbols-outlined">thumb_down</span>
                    Considerations
                  </h3>
                  <ul className="space-y-3">
                    {product.considerations.map((con, idx) => (
                      <li key={idx} className="flex items-center gap-2 opacity-80">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Section: Similar Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-section-padding-desktop border-t border-outline-variant/10 dark:border-white/5 pt-16">
            <h2 className="font-headline-md text-headline-md font-bold mb-10">Similar Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relProduct) => (
                <Link
                  key={relProduct.id}
                  href={`/product/${relProduct.id}`}
                  className="glass-card rounded-xl p-6 group hover:border-primary/50 dark:hover:border-primary-fixed-dim/50 transition-colors flex flex-col h-full"
                >
                  <div className="aspect-square mb-6 overflow-hidden rounded-lg bg-surface-container-low dark:bg-white/5 flex items-center justify-center p-4">
                    {relProduct.images && relProduct.images[0] ? (
                      <img
                        alt={relProduct.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        src={relProduct.images[0]}
                      />
                    ) : (
                      <span className="material-symbols-outlined text-[32px] text-outline-variant">image</span>
                    )}
                  </div>
                  <h4 className="font-bold mb-1 line-clamp-1">{relProduct.title}</h4>
                  <p className="text-on-surface-variant dark:text-surface-variant/80 text-label-caps mb-4 capitalize">
                    {relProduct.category}
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="font-bold">${relProduct.price.toLocaleString()}</span>
                    <button className="material-symbols-outlined text-primary dark:text-primary-fixed-dim hover:scale-110 transition-transform">
                      chevron_right
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
