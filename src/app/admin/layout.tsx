"use client";

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import TopNavBar from '@/components/TopNavBar';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    // Check local storage for admin auth token
    const isAuthenticated = localStorage.getItem('admin_authenticated') === 'true';

    if (isLoginPage) {
      // If already logged in and going to login page, redirect to dashboard
      if (isAuthenticated) {
        router.push('/admin');
      } else {
        setAuthorized(true);
        setLoading(false);
      }
    } else {
      // Protecting other admin pages
      if (!isAuthenticated) {
        router.push('/admin/login');
      } else {
        setAuthorized(true);
        setLoading(false);
      }
    }
  }, [pathname, isLoginPage, router]);

  // Loading spinner during auth check
  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 dark:bg-zinc-950 text-on-surface dark:text-inverse-on-surface">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="font-label-caps text-label-caps tracking-widest text-on-surface-variant/70">
            SECURE ACCESS AUTHORIZING...
          </p>
        </div>
      </div>
    );
  }

  // Render cleanly for login page
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Double nav dashboard for all other admin routes
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <TopNavBar />
      <div className="flex flex-col md:flex-row flex-grow pt-[72px] h-[calc(100vh-72px)] overflow-hidden">
        <AdminSidebar />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto no-scrollbar">
          <div className="max-w-7xl mx-auto w-full h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
