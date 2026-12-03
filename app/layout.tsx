import type {Metadata} from 'next';
import {SiteShell} from '@/components/site-shell';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ali-halilovic-portfolio.aiyoh.chatgpt.site'),
  title: {
    default: 'Ali Halilović — Full-stack developer',
    template: '%s — Ali Halilović'
  },
  description: 'Portfolio of Ali Halilović, a full-stack developer building useful, thoughtful software.',
  authors: [{name: 'Ali Halilović'}],
  openGraph: {
    type: 'website',
    title: 'Ali Halilović — Full-stack developer',
    description: 'Full-stack developer building useful, thoughtful software.'
  }
};

const themeScript = `
  try {
    const stored = localStorage.getItem('theme');
    const theme = stored || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (_) {}
`;

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
      </head>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
