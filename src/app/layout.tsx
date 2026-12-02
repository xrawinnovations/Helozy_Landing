import '@fontsource-variable/caveat';
import '@fontsource-variable/inter';
import '@fontsource-variable/plus-jakarta-sans';
import './site.css';
import './sections.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { CookieConsent } from '@/components/CookieConsent';
import { SmoothScroll } from '@/components/SmoothScroll';
import { StructuredData } from '@/components/StructuredData';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  // The share image comes from app/opengraph-image.tsx; Next adds its og:image tags.
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title: 'HeloZy: the online classroom for tutors',
    description: site.shareDescription,
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HeloZy: the online classroom for tutors',
    description: site.shareDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0c0c0f',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StructuredData />
        <SmoothScroll />
        <CookieConsent />
        {children}
      </body>
    </html>
  );
}
