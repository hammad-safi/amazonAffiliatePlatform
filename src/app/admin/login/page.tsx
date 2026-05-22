"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Artificial premium authentication timeout delay
    setTimeout(() => {
      // In mock auth, any valid password or email lets the admin in for prototyping,
      // but let's check a standard key for realism.
      if (email.includes('@aether.com') || email === 'admin@aether.com' || password === 'admin') {
        setStatus('success');
        localStorage.setItem('admin_authenticated', 'true');
        setTimeout(() => {
          router.push('/admin');
        }, 800);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 2500);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-gutter overflow-hidden relative bg-slate-100 dark:bg-zinc-950 transition-colors duration-300">
      {/* Background Atmospheric Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px]"></div>
      
      {/* Return to Shop Button */}
      <Link
        href="/"
        className="absolute top-6 left-6 flex items-center gap-1 text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
      >
        <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        Return to Shop
      </Link>

      {/* Login Container */}
      <main className="w-full max-w-[440px] z-10">
        <div className="glass-card rounded-xl p-10 flex flex-col gap-8 transform hover:scale-[1.005]">
          {/* Brand & Header */}
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-2 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-on-primary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                offline_bolt
              </span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tighter font-extrabold">
              Aether electronics
            </h1>
            <p className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant uppercase tracking-widest text-[10px]">
              Admin Console
            </p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-6" onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="flex flex-col gap-2 group">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant ml-1" htmlFor="email">
                Corporate Email
              </label>
              <div className="relative flex items-center border border-outline-variant/30 dark:border-white/10 rounded-lg bg-surface-container-lowest/50 dark:bg-white/5 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
                <span className="material-symbols-outlined absolute left-4 text-outline dark:text-surface-variant">mail</span>
                <input
                  className="w-full bg-transparent border-none py-4 pl-12 pr-4 text-on-surface dark:text-inverse-on-surface font-body-md focus:outline-none placeholder:text-outline/50 dark:placeholder:text-white/20"
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@aether.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2 group">
              <div className="flex justify-between items-center ml-1">
                <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant" htmlFor="password">
                  Security Key
                </label>
                <a href="#" className="font-label-caps text-label-caps text-primary dark:text-primary-fixed-dim hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative flex items-center border border-outline-variant/30 dark:border-white/10 rounded-lg bg-surface-container-lowest/50 dark:bg-white/5 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
                <span className="material-symbols-outlined absolute left-4 text-outline dark:text-surface-variant">lock</span>
                <input
                  className="w-full bg-transparent border-none py-4 pl-12 pr-12 text-on-surface dark:text-inverse-on-surface font-body-md focus:outline-none placeholder:text-outline/50 dark:placeholder:text-white/20"
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-outline dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-3 ml-1">
              <input
                className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary/20 dark:bg-white/5 cursor-pointer"
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant cursor-pointer select-none" htmlFor="remember">
                Keep me signed in for 30 days
              </label>
            </div>

            {/* Sign In Button */}
            <button
              disabled={status === 'loading' || status === 'success'}
              className={`mt-2 w-full font-label-caps text-label-caps py-5 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-300 group cursor-pointer ${
                status === 'success'
                  ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                  : status === 'error'
                  ? 'bg-rose-600 text-white shadow-rose-500/20'
                  : 'bg-primary text-on-primary shadow-primary/25 hover:bg-primary-container hover:-translate-y-0.5 active:scale-[0.98]'
              }`}
              type="submit"
            >
              {status === 'loading' && (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  AUTHENTICATING...
                </>
              )}
              {status === 'success' && (
                <>
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  SUCCESS
                </>
              )}
              {status === 'error' && (
                <>
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  ACCESS DENIED
                </>
              )}
              {status === 'idle' && (
                <>
                  SIGN INTO CONSOLE
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Footer Message */}
          <div className="pt-4 border-t border-outline-variant/10 dark:border-white/5 text-center">
            <p className="font-body-md text-[13px] text-on-surface-variant/70 dark:text-surface-variant/70 leading-relaxed">
              © 2026 Aether Electronics. Precision in performance. <br />
              Authorized personnel only. Access is monitored.
            </p>
          </div>
        </div>

        {/* Secondary Links */}
        <div className="flex justify-center gap-8 mt-8">
          <a href="#" className="font-label-caps text-label-caps text-on-surface-variant/50 hover:text-primary dark:hover:text-primary-fixed-dim transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">help</span> Support
          </a>
          <a href="#" className="font-label-caps text-label-caps text-on-surface-variant/50 hover:text-primary dark:hover:text-primary-fixed-dim transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">security</span> Privacy
          </a>
        </div>
      </main>
    </div>
  );
}
