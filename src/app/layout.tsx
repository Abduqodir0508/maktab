import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SchoolFinder - Toshkent Xususiy Maktablari',
  description: 'Toshkent shahridagi eng yaxshi xususiy maktablarni qidirish, filtrlash va solishtirish',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}