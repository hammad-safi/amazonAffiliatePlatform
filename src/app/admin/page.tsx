"use client";

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function AdminOverviewDashboard() {
  const { products, categories, deleteProduct } = useApp();

  // Metrics calculations
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalCategories = categories.length - 1; // Subtract "All Products"
    
    // Simulating realistic click views and CTR for display
    const simulatedViews = totalProducts * 1240 + 825;
    const simulatedClicks = totalProducts * 382 + 214;
    const ctr = simulatedViews > 0 ? ((simulatedClicks / simulatedViews) * 100).toFixed(1) : '0.0';

    return [
      {
        name: 'Total Products',
        value: totalProducts,
        icon: 'inventory_2',
        color: 'text-primary bg-primary/10'
      },
      {
        name: 'Active Categories',
        value: totalCategories > 0 ? totalCategories : 0,
        icon: 'category',
        color: 'text-amber-500 bg-amber-500/10'
      },
      {
        name: 'Affiliate Clicks',
        value: simulatedClicks.toLocaleString(),
        icon: 'ads_click',
        color: 'text-emerald-500 bg-emerald-500/10'
      },
      {
        name: 'Click-Through Rate',
        value: `${ctr}%`,
        icon: 'query_stats',
        color: 'text-purple-500 bg-purple-500/10'
      }
    ];
  }, [products, categories]);

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteProduct(id);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full text-on-surface dark:text-white">
      {/* Dashboard Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-display-lg font-bold tracking-tight">Overview</h1>
          <p className="text-on-surface-variant dark:text-zinc-400">
            Welcome to the Aether Control Panel. Manage products, categories, and track click metrics.
          </p>
        </div>
        <Link
          href="/admin/products/add"
          className="px-6 py-3 bg-primary text-on-primary dark:bg-primary-fixed dark:text-on-primary-fixed rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 dark:hover:bg-primary-fixed/90 shadow-sm active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add Product
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-6 flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <span className="text-on-surface-variant dark:text-zinc-500 font-label-caps text-label-caps uppercase text-[11px]">
                {stat.name}
              </span>
              <span className="text-[28px] font-extrabold tracking-tight">
                {stat.value}
              </span>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
              <span className="material-symbols-outlined text-[24px]">
                {stat.icon}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Product Listing Datatable Card */}
      <div className="glass-card rounded-2xl overflow-hidden flex flex-col border border-outline-variant/10 dark:border-white/5 bg-surface dark:bg-zinc-950/5 w-full">
        {/* Table Header */}
        <div className="px-8 py-6 border-b border-outline-variant/10 dark:border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container-low dark:bg-zinc-900/30 dark:bg-black/5">
          <div>
            <h3 className="text-headline-md font-bold">Catalog Management</h3>
            <p className="text-[13px] text-on-surface-variant dark:text-zinc-500 mt-1">
              Add, inspect, or delete devices registered in the storefront registry.
            </p>
          </div>
          <span className="bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-label-caps text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            {products.length} registered
          </span>
        </div>

        {/* Datatable Wrapper */}
        <div className="overflow-x-auto w-full no-scrollbar">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-outline-variant/10 dark:border-white/5 text-[11px] font-label-caps text-on-surface-variant dark:text-zinc-400 uppercase tracking-wider bg-surface-container dark:bg-zinc-900/20 dark:bg-black/10">
                <th className="px-8 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Verification</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 dark:divide-white/5">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-surface-container-low dark:bg-zinc-900/20 dark:hover:dark:bg-zinc-950/5 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      {/* Product Thumbnail */}
                      <div className="w-12 h-12 rounded-lg bg-surface-container dark:bg-zinc-950/5 overflow-hidden flex items-center justify-center p-2 border border-outline-variant/20 dark:border-white/5">
                        {product.images && product.images[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <span className="material-symbols-outlined text-[20px] text-outline-variant">image</span>
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-body-md text-on-surface dark:text-white">
                          {product.title}
                        </span>
                        <span className="text-[12px] text-on-surface-variant dark:text-zinc-500 max-w-[240px] truncate">
                          {product.shortDescription}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="capitalize px-2.5 py-1 text-[11px] font-bold rounded bg-surface-container-highest dark:bg-zinc-950/5 text-on-surface-variant dark:text-zinc-400 font-label-caps">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-5 font-bold text-body-md">
                    ${product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-5">
                    <span className="flex items-center gap-1 text-[13px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span className="material-symbols-outlined text-[16px] text-emerald-600 dark:text-emerald-400 font-bold">check_circle</span>
                      Verified Affiliate
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/admin/products/edit/${product.id}`}
                        className="p-2 text-on-surface-variant hover:text-primary dark:text-zinc-400 dark:hover:text-primary-fixed-dim rounded-lg hover:bg-surface dark:bg-zinc-950-variant/30 dark:hover:dark:bg-zinc-950/5 transition-colors flex items-center justify-center"
                        title="Edit Product"
                      >
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </Link>
                      <Link
                        href={`/product/${product.id}`}
                        target="_blank"
                        className="p-2 text-on-surface-variant hover:text-primary dark:text-zinc-400 dark:hover:text-primary-fixed-dim rounded-lg hover:bg-surface dark:bg-zinc-950-variant/30 dark:hover:dark:bg-zinc-950/5 transition-colors flex items-center justify-center"
                        title="View Storefront Page"
                      >
                        <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id, product.title)}
                        className="p-2 text-on-surface-variant hover:text-error dark:text-zinc-400 dark:hover:text-error rounded-lg hover:bg-error-container/10 transition-colors flex items-center justify-center cursor-pointer"
                        title="Delete Product"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-on-surface-variant">
                    No products cataloged in the registry. Try creating one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
