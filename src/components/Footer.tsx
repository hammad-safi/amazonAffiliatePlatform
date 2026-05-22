import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant/10 dark:border-white/5 transition-colors duration-300">
      <div className="py-section-padding-desktop px-gutter max-w-container-max mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-sm">
          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface mb-4">
            Sigma electronics
          </h2>
          <p className="text-on-surface-variant dark:text-surface-variant text-body-md mb-6 leading-relaxed">
            Precision in performance. We specialize in identifying the intersection of technical excellence and aesthetic purity.
          </p>
          <p className="text-on-surface-variant dark:text-surface-variant/60 font-label-caps text-label-caps opacity-60">
            © 2026 Sigma Electronics. Precision in performance.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-bold text-on-surface dark:text-inverse-on-surface font-body-lg">Shop</span>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Smartphones</a>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Laptops</a>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Audio</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-bold text-on-surface dark:text-inverse-on-surface font-body-lg">Legal</span>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Privacy Policy</a>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Terms of Service</a>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Affiliate Disclosure</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-bold text-on-surface dark:text-inverse-on-surface font-body-lg">Support</span>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Contact Us</a>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Shipping Info</a>
            <a href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-body-md">Help Center</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
