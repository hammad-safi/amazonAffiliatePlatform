"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category } from '@/data/mockData';

// ─── localStorage cache keys ──────────────────────────────────────────────────
const LS_PRODUCTS_KEY = 'swe_products_cache';
const LS_CATEGORIES_KEY = 'swe_categories_cache';

function readLocalCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeLocalCache<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Silently swallow – localStorage quota exceeded or blocked
  }
}

// ─── Context types ────────────────────────────────────────────────────────────

interface AppContextType {
  products: Product[];
  categories: Category[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => Promise<Product>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  addCategory: (name: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // ── Fetch products + categories from API ────────────────────────────────────
  const fetchData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const [prodRes, catRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/categories'),
      ]);

      if (prodRes.ok && catRes.ok) {
        const prodData: Product[] = await prodRes.json();
        const catData: Category[] = await catRes.json();

        setProducts(prodData);
        setCategories(catData);

        // Persist to localStorage so the next page load is instant
        writeLocalCache(LS_PRODUCTS_KEY, prodData);
        writeLocalCache(LS_CATEGORIES_KEY, catData);
      }
    } catch (error) {
      console.error('Failed to fetch storefront database entries:', error);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    // ── Stale-While-Revalidate ─────────────────────────────────────────────
    // 1. Try to load from localStorage immediately (zero-latency render)
    const cachedProducts = readLocalCache<Product[]>(LS_PRODUCTS_KEY);
    const cachedCategories = readLocalCache<Category[]>(LS_CATEGORIES_KEY);

    if (cachedProducts && cachedProducts.length > 0 && cachedCategories && cachedCategories.length > 0) {
      // Render instantly with cached data; remove skeleton loader
      setProducts(cachedProducts);
      setCategories(cachedCategories);
      setLoading(false);

      // 2. Silently revalidate in the background so data stays fresh
      fetchData(true);
    } else {
      // 3. No cache → show skeleton and wait for the real fetch
      fetchData(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Mutations ───────────────────────────────────────────────────────────────

  const addProduct = async (newProduct: Omit<Product, 'id'>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to publish product onto database.');
      }

      const savedProduct: Product = await res.json();
      const updated = [savedProduct, ...products];
      setProducts(updated);
      writeLocalCache(LS_PRODUCTS_KEY, updated);

      // Refresh categories list in case a new one was auto-created
      const catRes = await fetch('/api/categories');
      if (catRes.ok) {
        const cats: Category[] = await catRes.json();
        setCategories(cats);
        writeLocalCache(LS_CATEGORIES_KEY, cats);
      }

      return savedProduct;
    } catch (error: any) {
      console.error('Database addProduct error:', error);
      alert(error.message || 'Failed to add product to database.');
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to delete product from database.');
      }

      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      writeLocalCache(LS_PRODUCTS_KEY, updated);
    } catch (error: any) {
      console.error('Database deleteProduct error:', error);
      alert(error.message || 'Failed to delete product.');
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to update product.');
      }

      const updatedProduct: Product = await res.json();
      const updated = products.map((p) => (p.id === id ? updatedProduct : p));
      setProducts(updated);
      writeLocalCache(LS_PRODUCTS_KEY, updated);
      return updatedProduct;
    } catch (error: any) {
      console.error('Database updateProduct error:', error);
      alert(error.message || 'Failed to update product.');
      throw error;
    }
  };

  const addCategory = async (name: string) => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to create category in database.');
      }

      const savedCat: Category = await res.json();
      const updated = [...categories, savedCat];
      setCategories(updated);
      writeLocalCache(LS_CATEGORIES_KEY, updated);
    } catch (error: any) {
      console.error('Database addCategory error:', error);
      alert(error.message || 'Failed to add category.');
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/categories?id=${id}`, { method: 'DELETE' });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to delete category.');
      }

      const updated = categories.filter((c) => c.id !== id);
      setCategories(updated);
      writeLocalCache(LS_CATEGORIES_KEY, updated);
    } catch (error: any) {
      console.error('Database deleteCategory error:', error);
      alert(error.message || 'Failed to delete category.');
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        categories,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        deleteCategory,
        loading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
