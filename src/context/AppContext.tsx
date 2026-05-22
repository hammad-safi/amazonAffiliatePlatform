"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category } from '@/data/mockData';

interface AppContextType {
  products: Product[];
  categories: Category[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => Promise<Product>;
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

  // Fetch initial catalog data from Neon DB
  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/categories')
      ]);

      if (prodRes.ok && catRes.ok) {
        const prodData = await prodRes.json();
        const catData = await catRes.json();
        setProducts(prodData);
        setCategories(catData);
      }
    } catch (error) {
      console.error('Failed to fetch storefront database entries:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addProduct = async (newProduct: Omit<Product, 'id'>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to publish product onto database.');
      }

      const savedProduct = await res.json();
      setProducts(prev => [savedProduct, ...prev]);
      
      // Refresh categories list since new category might have been created
      const catRes = await fetch('/api/categories');
      if (catRes.ok) {
        setCategories(await catRes.json());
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
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to delete product from database.');
      }

      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (error: any) {
      console.error('Database deleteProduct error:', error);
      alert(error.message || 'Failed to delete product.');
    }
  };

  const addCategory = async (name: string) => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to create category in database.');
      }

      const savedCat = await res.json();
      setCategories(prev => [...prev, savedCat]);
    } catch (error: any) {
      console.error('Database addCategory error:', error);
      alert(error.message || 'Failed to add category.');
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/categories?id=${id}`, {
        method: 'DELETE'
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to delete category.');
      }

      setCategories(prev => prev.filter(c => c.id !== id));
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
        deleteProduct,
        addCategory,
        deleteCategory,
        loading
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
