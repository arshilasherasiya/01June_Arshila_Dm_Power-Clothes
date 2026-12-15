import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async rewrites() {
    return [
      { source: '/Sitemap.xml', destination: '/sitemap.xml' },
      { source: '/sitemaps.xml', destination: '/sitemap.xml' },
      { source: '/Robot.txt', destination: '/robots.txt' },
      { source: '/Robots.txt', destination: '/robots.txt' },
      { source: '/robot.txt', destination: '/robots.txt' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(sitemap|Sitemap|sitemaps|store-sitemap)\\.xml',
        headers: [
          { key: 'Content-Type', value: 'application/xml; charset=utf-8' },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source: '/(robots|Robots|robot|Robot)\\.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source:
          '/:path((?!sitemap\\.xml|Sitemap\\.xml|sitemaps\\.xml|store-sitemap\\.xml|robots\\.txt|Robots\\.txt|robot\\.txt|Robot\\.txt).*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
