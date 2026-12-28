import './globals.css';
import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A3D31',
};

export const metadata: Metadata = {
  title: 'OudGuide — Worldwide Oud & Fragrance Knowledge Portal',
  description: 'OudGuide is a worldwide oud and fragrance knowledge portal, business directory and supplier-matching service.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.oudguide.com'),
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', sizes: '256x256', type: 'image/png' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
