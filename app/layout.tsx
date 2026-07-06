import { Analytics } from '@vercel/analytics/next';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AGBONLAHOR MIRACLE ETINOSA | Full Stack Engineer',
  description: 'AGBONLAHOR MIRACLE ETINOSA - Professional Full Stack Engineer. Modern portfolio showcasing scalable web applications, cloud architecture, and interactive product design.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
