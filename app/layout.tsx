import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: "Paradox '26 Gantt Viewer",
  description:
    'Interactive Gantt chart viewer for Paradox 2026 event planning — FR & Finance departments',
  keywords: ['gantt', 'paradox', 'timeline', 'project management', 'IITM'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
