import type { Metadata } from "next";
import { ThemeProvider } from '@/context/ThemeContext';
import { AppProvider } from '@/context/AppContext';
import "./globals.css";

export const metadata: Metadata = {
  title: "Sigma Electronics | Precision Performance",
  description: "Every device hand-picked for architectural integrity, performance ceilings, and visionary design. Experience the edge of innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        {/* Material Symbols Outlined from Google Fonts */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" 
          rel="stylesheet" 
        />
        {/* Google Fonts Inter */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface transition-colors duration-300">
        <ThemeProvider>
          <AppProvider>
            {children}
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
