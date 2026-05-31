import React from 'react';
import Link from 'next/link';

interface Section {
  heading: string;
  body: React.ReactNode;
}

interface LegalLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: Section[];
  relatedLinks: { label: string; href: string }[];
}

export default function LegalLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  sections,
  relatedLinks,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-2">{badge}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">{title}</h1>
          <p className="mt-2 text-sm text-neutral-500 dark:text-white/40">{subtitle}</p>
          <div className="flex items-center gap-2 mt-4">
            <span className="material-symbols-outlined text-[14px] text-neutral-400 dark:text-white/25">calendar_today</span>
            <span className="text-xs text-neutral-400 dark:text-white/30">Last updated: {lastUpdated}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6">

          {/* Main content */}
          <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] overflow-hidden">

            {/* Affiliate notice banner */}
            <div className="px-6 sm:px-8 py-4 bg-amber-50 dark:bg-amber-900/10 border-b border-amber-200/60 dark:border-amber-700/20 flex items-start gap-3">
              <span className="material-symbols-outlined text-[16px] text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0">info</span>
              <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                <span className="font-bold">Affiliate Disclosure:</span> Segma Electronics participates in the Amazon Associates Program. We may earn a commission when you purchase through our links, at no extra cost to you.
              </p>
            </div>

            <div className="px-6 sm:px-8 py-8 space-y-8">
              {sections.map((section, i) => (
                <section key={i} className={i > 0 ? 'pt-8 border-t border-black/[0.05] dark:border-white/[0.05]' : ''}>
                  <h2 className="text-base font-bold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="text-[10px] font-bold text-neutral-400 dark:text-white/25 bg-neutral-100 dark:bg-white/[0.06] px-2 py-0.5 rounded-full tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="text-sm text-neutral-600 dark:text-white/50 leading-relaxed space-y-3">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            {/* Footer contact strip */}
            <div className="px-6 sm:px-8 py-5 bg-neutral-50 dark:bg-white/[0.02] border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-neutral-500 dark:text-white/30">
                Questions about this page?{' '}
                <a href="mailto:support.webzen.tech@gmail.com" className="text-neutral-900 dark:text-white font-semibold hover:underline">
                  support.webzen.tech@gmail.com
                </a>
              </p>
              <p className="text-xs text-neutral-400 dark:text-white/25">
                © {new Date().getFullYear()} Segma Electronics
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">

            {/* On this page */}
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] p-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-3">On This Page</p>
              <ol className="space-y-2">
                {sections.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-white/40">
                    <span className="text-neutral-300 dark:text-white/20 font-mono tabular-nums flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                    {s.heading}
                  </li>
                ))}
              </ol>
            </div>

            {/* Related pages */}
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] p-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-3">Legal Pages</p>
              <div className="space-y-1">
                {relatedLinks.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center justify-between text-xs font-medium text-neutral-600 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white py-1.5 transition-colors group"
                  >
                    {label}
                    <span className="material-symbols-outlined text-[14px] text-neutral-300 dark:text-white/20 group-hover:text-neutral-600 dark:group-hover:text-white/50 transition-colors">arrow_forward</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Affiliate trust badge */}
            <div className="bg-neutral-900 dark:bg-white/[0.04] rounded-2xl border border-black/[0.1] dark:border-white/[0.07] p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[16px] text-amber-400">verified</span>
                <span className="text-xs font-bold text-white dark:text-white">Amazon Associate</span>
              </div>
              <p className="text-[11px] text-white/50 leading-relaxed">
                Segma Electronics is a participant in the Amazon Associates Program, an affiliate advertising program designed to earn fees by linking to Amazon.
              </p>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}
