import type { Metadata } from 'next';
import { description, publicLandingPage, siteUrl, socialImage, title } from '@/lib/seo';
import '@fontsource-variable/noto-sans-jp';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl() ?? publicLandingPage),
  title,
  description,
  verification: { google: 'v3jGjSNlx1OcbzjI9tON6f3Ru7IOfgf4wF6VedIn9SQ' },
  twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="ja"><body>{children}</body></html>;
}
