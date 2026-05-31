import type { Metadata } from 'next';
import RootProviders from '@/components/RootProviders';
import TopNavBar from '@/components/TopNavBar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sigma Electronics | Precision Performance',
  description: 'Every device hand-picked for architectural integrity, performance ceilings, and visionary design. Experience the edge of innovation.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{ __html: `
            (function() {
              const theme = localStorage.getItem('theme');
              if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
              }
            })();
          ` }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-on-surface transition-colors duration-300">
        <RootProviders>
          <TopNavBar />
          <main className="flex-1 pt-[72px]">
            {children}
          </main>
        </RootProviders>
      </body>
    </html>
  );
}
