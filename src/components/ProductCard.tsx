import React from 'react';
import Link from 'next/link';
import { Product } from '@/data/mockData';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Try to find a tag to display as a badge, or default to a standard premium banner
  const premiumTag = product.tags.includes('Premium Choice') || product.tags.includes('ANC KING') 
    ? 'Premium Choice' 
    : product.tags.includes('AI-POWERED') || product.tags.includes('M3 MAX CHIP')
    ? 'Cutting Edge'
    : 'Best Seller';

  return (
    <article className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group text-on-surface dark:text-inverse-on-surface transition-colors duration-300">
      {/* Image container */}
      <div className="relative h-[320px] bg-surface-container-low dark:bg-white/5 overflow-hidden product-image-container">
        {product.images && product.images[0] ? (
          <img
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            src={product.images[0]}
            alt={product.featuredImageAlt || product.title}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-outline-variant/10 text-on-surface-variant">
            <span className="material-symbols-outlined text-[64px]">image</span>
          </div>
        )}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 dark:bg-inverse-surface/90 backdrop-blur text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest text-primary dark:text-primary-fixed-dim shadow-sm">
            {premiumTag}
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-headline-md text-headline-md font-semibold line-clamp-1">
            {product.title}
          </h3>
          <span className="text-primary dark:text-primary-fixed-dim font-bold text-lg whitespace-nowrap">
            ${product.price.toLocaleString()}
          </span>
        </div>

        {/* Specifications Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {product.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-1 rounded-md bg-surface-container-highest dark:bg-white/5 text-on-surface-variant dark:text-surface-variant font-label-caps text-[10px] whitespace-nowrap uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-on-surface-variant dark:text-surface-variant/80 text-body-md line-clamp-2 mb-8">
          {product.shortDescription}
        </p>

        {/* Action Buttons */}
        <div className="mt-auto space-y-3">
          <Link
            href={`/product/${product.id}`}
            className="w-full py-4 rounded-xl bg-primary text-on-primary font-bold hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/80 transition-all shadow-sm flex items-center justify-center"
          >
            View Details
          </Link>
          
          <a
            href={product.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl border border-outline dark:border-white/20 text-on-surface-variant dark:text-surface-variant font-semibold hover:bg-surface-variant/20 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
          >
            View on Amazon 
            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
          </a>
        </div>
      </div>
    </article>
  );
}
