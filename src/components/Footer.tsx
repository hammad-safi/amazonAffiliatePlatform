import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-neutral-100 dark:bg-zinc-950 border-t border-black/[0.06] dark:border-white/[0.06] transition-colors duration-300">
      <div className="py-section-padding-desktop px-gutter max-w-container-max mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-sm">
          <h2 className="font-headline-md text-headline-md text-neutral-900 dark:text-white mb-4">
            Sigma electronics
          </h2>
          <p className="text-neutral-500 dark:text-zinc-400 text-body-md mb-6 leading-relaxed">
            Precision in performance. We specialize in identifying the intersection of technical excellence and aesthetic purity.
          </p>
          <p className="text-neutral-400 dark:text-zinc-500 font-label-caps text-label-caps">
            © 2026 Sigma Electronics. Precision in performance.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-bold text-neutral-900 dark:text-white font-body-lg">Shop</span>
            <a href="#" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Smartphones</a>
            <a href="#" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Laptops</a>
            <a href="#" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Audio</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-bold text-neutral-900 dark:text-white font-body-lg">Legal</span>
            <a href="/privacy" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Privacy Policy</a>
            <a href="/disclaimer" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Disclaimer</a>
            <a href="/terms" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Terms of Service</a>
            <a href="#" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Affiliate Disclosure</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-bold text-neutral-900 dark:text-white font-body-lg">Support</span>
            <a href="/contact" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Contact Us</a>
            <a href="https://wa.me/923145660928" target="_blank" rel="noreferrer" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">WhatsApp</a>
            <a href="#" className="text-neutral-500 dark:text-zinc-400 hover:text-primary dark:hover:text-blue-400 transition-colors text-body-md">Help Center</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
