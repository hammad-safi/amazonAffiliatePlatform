"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function TopNavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { searchQuery, setSearchQuery, categories, activeCategory, setActiveCategory } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  const isAdmin = pathname?.startsWith('/admin');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-[30px] border-b border-black/[0.06] dark:border-white/[0.06] shadow-sm h-[72px] transition-colors duration-300">
      <div className="max-w-container-max mx-auto px-gutter h-full flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-headline-md font-bold tracking-tighter text-neutral-900 dark:text-white hover:opacity-90">
            Sigma electronics
          </Link>

          {/* Primary site links (desktop) */}
          <nav className="hidden lg:flex items-center gap-4">
            <Link href="/contact" className={`text-sm text-neutral-600 dark:text-zinc-400 hover:text-primary`}>Contact</Link>
            <Link href="/terms" className={`text-sm text-neutral-600 dark:text-zinc-400 hover:text-primary`}>Terms</Link>
            <Link href="/privacy" className={`text-sm text-neutral-600 dark:text-zinc-400 hover:text-primary`}>Privacy</Link>
          </nav>

          {/* Admin Nav Link indicator */}
          {isAdmin && (
            <span className="hidden md:inline-block bg-primary/10 dark:bg-blue-500/20 text-primary dark:text-blue-400 font-label-caps text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Control Panel
            </span>
          )}
        </div>

        {/* Search, Theme and Menu Actions */}
        <div className="flex items-center gap-4">
          {/* Search Bar (Hidden in Admin, Hidden on Mobile) */}
          {!isAdmin && (
            <div className="hidden lg:flex items-center bg-neutral-100 dark:bg-white/[0.06] rounded-full px-4 py-2 border border-black/[0.06] dark:border-white/[0.08]">
              <span className="material-symbols-outlined text-neutral-400 dark:text-zinc-500 text-[20px] mr-2">search</span>
              <input
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-body-md w-48 placeholder:text-neutral-400 dark:placeholder:text-zinc-500 text-neutral-900 dark:text-white"
                placeholder="Search Sigma gear..."
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={handleToggleTheme}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-white/[0.08] rounded-full transition-all active:scale-95 text-neutral-500 dark:text-zinc-400 cursor-pointer"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            <span className="material-symbols-outlined dark:hidden">dark_mode</span>
            <span className="material-symbols-outlined hidden dark:inline">light_mode</span>
          </button>

          {/* Admin Portal Shortcut / Return Storefront */}
          {isAdmin ? (
            <Link
              href="/"
              className="hidden md:flex items-center gap-1 text-label-caps font-label-caps text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">storefront</span>
              Shop
            </Link>
          ) : (
            <Link
              href="/admin"
              className="hidden md:flex items-center gap-1 text-label-caps font-label-caps text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
              Admin
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-neutral-100 dark:hover:bg-white/[0.08] rounded-full text-neutral-500 dark:text-zinc-400 cursor-pointer"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[72px] left-0 right-0 bg-white dark:bg-zinc-950 border-b border-black/[0.06] dark:border-white/[0.06] py-4 px-6 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {/* Mobile Search */}
          {!isAdmin && (
            <div className="flex items-center bg-neutral-100 dark:bg-white/[0.06] rounded-full px-4 py-2 border border-black/[0.06] dark:border-white/[0.08] w-full">
              <span className="material-symbols-outlined text-neutral-400 dark:text-zinc-500 text-[20px] mr-2">search</span>
              <input
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-body-md w-full placeholder:text-neutral-400 dark:placeholder:text-zinc-500 text-neutral-900 dark:text-white"
                placeholder="Search Sigma gear..."
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          )}

          {/* Mobile Admin Link */}
          <div className="border-t border-black/[0.06] dark:border-white/[0.06] pt-4 flex flex-col gap-2">
            {isAdmin ? (
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-2 font-semibold text-body-md text-neutral-900 dark:text-white"
              >
                <span className="material-symbols-outlined">storefront</span>
                Storefront
              </Link>
            ) : (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-2 font-semibold text-body-md text-neutral-900 dark:text-white"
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
