import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Cinzel, Cormorant_Garamond, Inter, Playfair_Display } from 'next/font/google';
import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics';
import { CookieConsent } from '@/components/seo/CookieConsent';
import { OrganizationSchema, WebSiteSchema } from '@/components/seo/StructuredData';
import { siteConfig } from '@/config/site';

const display = Cinzel({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const heading = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const accent = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-accent',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const gtmId = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || '';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'POWER CLOTHES — Style Your Power. Define Your Style.',
    template: '%s | POWER CLOTHES',
  },
  description:
    'Discover premium women’s fashion at POWER CLOTHES. Shop ethnic wear, western wear, casual wear, party wear, traditional wear, and seasonal collections in India.',
  keywords: [
    'women fashion India',
    'ethnic wear',
    'western wear',
    'kurtis online',
    'dresses for women',
    'party wear gowns',
    'POWER CLOTHES',
  ],
  authors: [{ name: 'POWER CLOTHES' }],
  creator: 'POWER CLOTHES',
  publisher: 'POWER CLOTHES',
  formatDetection: { telephone: false },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'POWER CLOTHES',
    title: 'POWER CLOTHES — Style Your Power. Define Your Style.',
    description:
      'Discover premium women’s fashion at POWER CLOTHES. Celebrate confidence, elegance and individuality.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'POWER CLOTHES — Women’s Fashion Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'POWER CLOTHES — Style Your Power. Define Your Style.',
    description:
      'Discover premium women’s fashion at POWER CLOTHES. Celebrate confidence, elegance and individuality.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${heading.variable} ${body.variable} ${accent.variable}`}>
      <head>
        <OrganizationSchema />
        <WebSiteSchema />
      </head>
      <body className="antialiased bg-beige text-charcoal">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        {children}
        <CookieConsent />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#171717',
              color: '#FFFFFF',
              fontSize: '14px',
              borderRadius: '4px',
            },
          }}
        />
      </body>
    </html>
  );
}
