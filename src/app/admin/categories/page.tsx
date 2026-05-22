"use client";

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';

export default function AdminCategoriesPage() {
  const { categories, addCategory, deleteCategory, products } = useApp();
  const [filterQuery, setFilterQuery] = useState('');
  const [newCatName, setNewCatName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Group products by category to display accurate product count
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const filteredCategories = useMemo(() => {
    // Exclude "All Products" virtual filter from list view
    return categories
      .filter(c => c.id !== 'all')
      .filter(c =>
        c.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
        c.id.toLowerCase().includes(filterQuery.toLowerCase())
      );
  }, [categories, filterQuery]);

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    addCategory(newCatName.trim());
    setNewCatName('');
    setIsAdding(false);
    alert(`Category "${newCatName}" successfully created and integrated!`);
  };

  const handleDelete = (id: string, name: string) => {
    // Check if category is currently bound to any products
    const productCount = categoryCounts[id] || 0;
    if (productCount > 0) {
      alert(`Cannot delete category "${name}" because it is currently linked to ${productCount} catalog products. Please re-assign those products first.`);
      return;
    }

    if (confirm(`Are you sure you want to delete category "${name}"?`)) {
      deleteCategory(id);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full text-on-surface dark:text-inverse-on-surface pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-display-lg font-bold tracking-tight">Category Management</h2>
          <p className="text-body-md text-on-surface-variant dark:text-surface-variant/80 mt-2">
            Organize and manage your product ecosystem architecture.
          </p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-primary text-on-primary dark:bg-primary-fixed dark:text-on-primary-fixed px-6 py-3 rounded-xl font-bold transition-all hover:bg-primary/95 shadow-sm active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Add New Category</span>
        </button>
      </div>

      {/* Inline Adding Panel */}
      {isAdding && (
        <form onSubmit={handleCreateCategory} className="glass-card rounded-2xl p-6 bg-surface dark:bg-white/5 border border-outline-variant/10 dark:border-white/5 animate-in slide-in-from-top duration-300">
          <h3 className="font-bold text-headline-md mb-4">Create New Category</h3>
          <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
            <div className="flex-1 w-full">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/70 mb-2 block">
                Category Name
              </label>
              <input
                className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-inverse-on-surface font-body-md"
                placeholder="e.g. Smart Wearables"
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                required
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto pt-2 sm:pt-0">
              <button
                type="submit"
                className="flex-1 sm:flex-initial px-6 py-3 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary/90 transition-all cursor-pointer"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="flex-1 sm:flex-initial px-6 py-3 border border-outline-variant/20 dark:border-white/10 text-on-surface-variant rounded-lg font-bold hover:bg-surface-variant/10 transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filters & Search Bar */}
      <div className="bg-surface dark:bg-white/5 p-6 rounded-2xl flex flex-wrap items-center gap-4 border border-outline-variant/10 dark:border-white/5 shadow-sm">
        <div className="flex-1 min-w-[300px] relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-surface-variant">
            filter_list
          </span>
          <input
            className="w-full bg-surface-container-low dark:bg-zinc-900 border-none rounded-xl pl-12 pr-4 py-3 text-body-md focus:ring-1 focus:ring-primary/20 text-on-surface dark:text-inverse-on-surface"
            placeholder="Filter categories by name or ID..."
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Bento Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((cat) => {
          const productCount = categoryCounts[cat.id] || 0;
          return (
            <div key={cat.id} className="glass-card rounded-[2rem] p-8 flex flex-col group bg-surface dark:bg-white/5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim">category</span>
                    <span className="font-label-caps text-[10px] tracking-widest text-primary dark:text-primary-fixed-dim uppercase font-bold">
                      Storefront Node
                    </span>
                  </div>
                  <h3 className="font-headline-md text-xl font-bold capitalize">{cat.name}</h3>
                </div>
                <div className="bg-primary/10 dark:bg-primary-fixed-dim/10 px-3 py-1 rounded-full text-primary dark:text-primary-fixed-dim">
                  <span className="font-bold text-sm">{productCount} Items</span>
                </div>
              </div>
              
              <p className="text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-8 leading-relaxed">
                Management segment mapping dynamic products categorized under the &quot;{cat.name}&quot; taxonomy filter.
              </p>
              
              <div className="mt-auto flex items-center gap-3">
                <button
                  onClick={() => alert('Category edit placeholder')}
                  className="flex-grow bg-surface-container-high hover:bg-surface-variant dark:bg-white/5 dark:hover:bg-white/10 text-on-surface dark:text-inverse-on-surface py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">edit</span>
                  Edit Name
                </button>
                <button
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="w-12 h-12 flex items-center justify-center rounded-xl border border-outline-variant/30 dark:border-white/10 text-on-surface-variant dark:text-surface-variant hover:text-error hover:border-error/30 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          );
        })}

        {/* Empty state if search returns nothing */}
        {filteredCategories.length === 0 && (
          <div className="col-span-full text-center py-12 text-on-surface-variant">
            No matching categories found in database.
          </div>
        )}

        {/* Add New Empty State Card trigger */}
        <div
          onClick={() => setIsAdding(true)}
          className="border-2 border-dashed border-outline-variant/30 dark:border-white/10 rounded-[2rem] p-8 flex flex-col items-center justify-center group hover:border-primary/50 dark:hover:border-primary-fixed-dim/50 transition-all cursor-pointer bg-surface/30 dark:bg-white/5 min-h-[220px]"
        >
          <div className="w-16 h-16 rounded-full bg-primary/5 dark:bg-primary-fixed-dim/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-3xl">add_circle</span>
          </div>
          <h3 className="font-headline-md text-xl font-bold">Create Category</h3>
          <p className="text-body-md text-on-surface-variant dark:text-surface-variant/70 text-center mt-2 px-4">
            Define a new product segment for the Aether catalog.
          </p>
        </div>
      </div>
    </div>
  );
}
