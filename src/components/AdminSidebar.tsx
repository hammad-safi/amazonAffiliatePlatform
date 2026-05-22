"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // Clear any admin auth token if it existed in localStorage
    localStorage.removeItem('admin_authenticated');
    router.push('/admin/login');
  };

  const navItems = [
    {
      name: 'Overview',
      href: '/admin',
      icon: 'dashboard'
    },
    {
      name: 'Categories',
      href: '/admin/categories',
      icon: 'category'
    },
    {
      name: 'AI Add Product',
      href: '/admin/products/add',
      icon: 'smart_toy'
    }
  ];

  return (
    <aside className="w-full md:w-64 bg-surface-container dark:bg-inverse-surface border-r border-on-surface/5 dark:border-white/5 flex flex-col md:h-[calc(100vh-72px)] sticky top-[72px] transition-colors duration-300">
      {/* Sidebar Links */}
      <nav className="flex-grow p-6 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-2 no-scrollbar border-b md:border-b-0 border-outline-variant/10 dark:border-white/5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-body-md whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-variant/50 dark:hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Action (Hidden or smaller on mobile row) */}
      <div className="p-6 border-t border-outline-variant/10 dark:border-white/5 hidden md:block">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-body-md text-error hover:bg-error-container/10 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined">logout</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
