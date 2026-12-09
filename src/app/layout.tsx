import type { Metadata } from 'next';
import { Suspense } from 'react';
import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics';
import { CookieConsent } from '@/components/seo/CookieConsent';
import { OrganizationSchema, WebSiteSchema } from '@/components/seo/StructuredData';
import { siteConfig } from '@/config/site';

const primaryGtmId = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || 'GTM-NZ4L9N36';
const gtmIds = Array.from(new Set([primaryGtmId, 'GTM-PSSWXQ67'].filter(Boolean)));

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'POWER CLOTHES — Style Your Power. Define Your Style.',
    template: '%s | POWER CLOTHES',
  },
  description:
    'Discover Indian women’s fashion at POWER CLOTHES — shop ethnic wear, western wear, casual essentials, party dresses, and seasonal styles online.',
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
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
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      'tmaeNjj6ak6wChviloJHcpYb9cW7E1Zo0cMdQxjGDII',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-7715643888696835" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7715643888696835"
          crossOrigin="anonymous"
        />
        {gtmIds.map((id) => (
          <script
            key={`gtm-script-${id}`}
            async
            src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
          />
        ))}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <OrganizationSchema />
        <WebSiteSchema />
      </head>
      <body className="antialiased bg-beige text-charcoal">
        {gtmIds.map((id) => (
          <noscript key={`gtm-noscript-${id}`}>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${id}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        ))}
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
