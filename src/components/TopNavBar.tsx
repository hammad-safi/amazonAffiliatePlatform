"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/context/AppContext';

export default function TopNavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery, categories, activeCategory, setActiveCategory } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = pathname?.startsWith('/admin');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-[30px] border-b border-on-surface/5 dark:border-white/5 shadow-sm h-[72px] transition-colors duration-300">
      <div className="max-w-container-max mx-auto px-gutter h-full flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-headline-md font-bold tracking-tighter text-on-surface dark:text-inverse-on-surface hover:opacity-90">
            Sigma electronics
          </Link>

          {/* Admin Nav Link indicator */}
          {isAdmin && (
            <span className="hidden md:inline-block bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-label-caps text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Control Panel
            </span>
          )}
        </div>

        {/* Search, Theme and Menu Actions */}
        <div className="flex items-center gap-4">
          {/* Search Bar (Hidden in Admin, Hidden on Mobile) */}
          {!isAdmin && (
            <div className="hidden lg:flex items-center bg-surface-variant/30 dark:bg-white/5 rounded-full px-4 py-2 border border-outline-variant/20 dark:border-white/10">
              <span className="material-symbols-outlined text-on-surface-variant dark:text-surface-variant text-[20px] mr-2">search</span>
              <input
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-body-md w-48 placeholder:text-on-surface-variant/50 dark:placeholder:text-white/30 text-on-surface dark:text-inverse-on-surface"
                placeholder="Search Sigma gear..."
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-surface-variant/50 dark:hover:bg-white/10 rounded-full transition-all active:scale-95 text-on-surface-variant dark:text-primary-fixed-dim cursor-pointer"
            aria-label="Toggle dark mode"
          >
            <span className="material-symbols-outlined">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Admin Portal Shortcut / Return Storefront */}
          {isAdmin ? (
            <Link
              href="/"
              className="hidden md:flex items-center gap-1 text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">storefront</span>
              Shop
            </Link>
          ) : (
            <Link
              href="/admin"
              className="hidden md:flex items-center gap-1 text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
              Admin
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-surface-variant/50 dark:hover:bg-white/10 rounded-full text-on-surface-variant dark:text-inverse-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[72px] left-0 right-0 bg-surface dark:bg-inverse-surface border-b border-on-surface/5 dark:border-white/5 py-4 px-6 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {/* Mobile Search */}
          {!isAdmin && (
            <div className="flex items-center bg-surface-variant/30 dark:bg-white/5 rounded-full px-4 py-2 border border-outline-variant/20 dark:border-white/10 w-full">
              <span className="material-symbols-outlined text-on-surface-variant dark:text-surface-variant text-[20px] mr-2">search</span>
              <input
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-body-md w-full placeholder:text-on-surface-variant/50 dark:placeholder:text-white/30 text-on-surface dark:text-inverse-on-surface"
                placeholder="Search Sigma gear..."
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          )}


          {/* Mobile Admin Link */}
          <div className="border-t border-outline-variant/10 dark:border-white/5 pt-4 flex flex-col gap-2">
            {isAdmin ? (
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-2 font-semibold text-body-md text-on-surface dark:text-inverse-on-surface"
              >
                <span className="material-symbols-outlined">storefront</span>
                Storefront
              </Link>
            ) : (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-2 font-semibold text-body-md text-on-surface dark:text-inverse-on-surface"
              >
                <span className="material-symbols-outlined">admin_panel_settings</span>
                Admin Panel
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
