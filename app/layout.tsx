import type {Metadata} from 'next';
import {Cascadia_Code} from 'next/font/google';
import {SiteShell} from '@/components/site-shell';
import './globals.css';

const cascadiaCode = Cascadia_Code({
  subsets: ['latin'],
  variable: '--font-cascadia',
  display: 'swap'
});

export const metadata: Metadata = {
  title: {
    default: 'Ali Halilović - Full-stack developer',
    template: '%s - Ali Halilović'
  },
  description: 'Portfolio of Ali Halilović, a full-stack developer building useful, thoughtful software.',
  authors: [{name: 'Ali Halilović'}],
  openGraph: {
    type: 'website',
    title: 'Ali Halilović - Full-stack developer',
    description: 'Full-stack developer building useful, thoughtful software.'
  }
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" className={cascadiaCode.variable} data-scroll-behavior="smooth">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
