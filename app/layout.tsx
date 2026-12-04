import type {Metadata} from 'next';
import {SiteShell} from '@/components/site-shell';
import './globals.css';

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
    <html lang="en" data-scroll-behavior="smooth">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
