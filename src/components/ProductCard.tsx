

"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function ProductCard({ product }: { product: import('@/data/mockData').Product }) {
  const [imgError, setImgError] = React.useState(false);

  function getBadge(tags: string[]): { label: string; variant: 'premium' | 'new' | 'sale' } {
    if (tags.some(t => ['Premium Choice', 'ANC KING'].includes(t)))
      return { label: 'Premium', variant: 'premium' };
    if (tags.some(t => ['AI-POWERED', 'M3 MAX CHIP'].includes(t)))
      return { label: 'New Tech', variant: 'new' };
    return { label: 'Top Pick', variant: 'sale' };
  }

  const badge = getBadge(product.tags);

  const badgeClass =
    badge.variant === 'premium'
      ? 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-600/40'
      : badge.variant === 'new'
      ? 'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-600/40'
      : 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-600/40';

  return (
    <article className="
      group flex flex-col h-full rounded-xl overflow-hidden
      bg-white dark:bg-zinc-900
      border border-black/[0.07] dark:border-white/[0.07]
      transition-all duration-300
      hover:border-black/[0.14] dark:hover:border-white/[0.14]
      hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.6)]
      hover:-translate-y-0.5
    ">

      {/* ── Image ── */}
      <div className="relative w-full aspect-[4/3] bg-neutral-100 dark:bg-zinc-800 overflow-hidden flex-shrink-0">
        {product.images?.[0] && !imgError ? (
          <img
            src={product.images[0]}
            alt={product.featuredImageAlt || product.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="material-symbols-outlined text-[40px] text-neutral-300 dark:text-zinc-600">image</span>
          </div>
        )}

        {/* Badge */}
        <span className={`absolute top-2.5 left-2.5 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full backdrop-blur-sm ${badgeClass}`}>
          {badge.label}
        </span>

        {/* Price chip */}
        <div className="
          absolute bottom-2.5 right-2.5
          bg-white/90 dark:bg-zinc-950/80 backdrop-blur-sm
          text-neutral-900 dark:text-white
          text-sm font-bold
          px-2.5 py-1 rounded-lg
          border border-black/[0.08] dark:border-white/[0.12]
        ">
          ${product.price.toLocaleString()}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-grow p-3 sm:p-4 gap-2 bg-white dark:bg-zinc-900">

        {/* Title */}
        <h3 className="
          text-sm sm:text-base font-semibold leading-snug
          text-neutral-900 dark:text-white
          line-clamp-2
        ">
          {product.title}
        </h3>

        {/* Short description */}
        <p className="
          hidden xs:block sm:block
          text-xs text-neutral-500 dark:text-zinc-400
          line-clamp-2 leading-relaxed
        ">
          {product.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-0.5">
          {product.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="
                text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider
                px-1.5 py-0.5 rounded-md
                bg-neutral-100 dark:bg-zinc-800
                text-neutral-500 dark:text-zinc-400
                whitespace-nowrap
              "
            >
              {tag}
            </span>
          ))}
          {product.tags.length > 3 && (
            <span className="text-[9px] font-medium text-neutral-400 dark:text-zinc-500 px-1 py-0.5 self-center">
              +{product.tags.length - 3}
            </span>
          )}
        </div>

        {/* ── Buttons ── */}
        <div className="mt-auto pt-3 flex flex-col gap-2">

          {/* Primary CTA */}
          <Link
            href={`/product/${product.id}`}
            className="
              w-full flex items-center justify-center gap-1.5
              py-2.5 sm:py-3 px-4 rounded-lg
              text-xs sm:text-sm font-semibold
              bg-neutral-900 dark:bg-white
              text-white dark:text-neutral-900
              hover:bg-neutral-700 dark:hover:bg-neutral-100
              active:scale-[0.98]
              transition-all duration-200
            "
          >
            View Details
          </Link>

          {/* Secondary CTA */}
          <a
            href={product.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-full flex items-center justify-center gap-1.5
              py-2 sm:py-2.5 px-4 rounded-lg
              text-xs sm:text-sm font-medium
              border border-black/[0.1] dark:border-white/[0.1]
              text-neutral-600 dark:text-zinc-400
              hover:bg-neutral-50 dark:hover:bg-white/[0.06]
              hover:text-neutral-900 dark:hover:text-white
              active:scale-[0.98]
              transition-all duration-200
            "
          >
            Amazon
            <span className="material-symbols-outlined text-[14px] leading-none">open_in_new</span>
          </a>

        </div>
      </div>
    </article>
  );
}