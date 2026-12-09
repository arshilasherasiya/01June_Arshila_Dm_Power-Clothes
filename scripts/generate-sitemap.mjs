import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataSource = fs.readFileSync(path.join(root, 'src', 'data', 'index.ts'), 'utf8');

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  'https://power-clothes.onrender.com'
).replace(/\/$/, '');

const today = new Date().toISOString().slice(0, 10);

const catSection = dataSource.slice(
  dataSource.indexOf('export const categories'),
  dataSource.indexOf('export const products')
);
const prodSection = dataSource.slice(
  dataSource.indexOf('export const products'),
  dataSource.indexOf('export const blogPosts')
);
const blogSection = dataSource.slice(
  dataSource.indexOf('export const blogPosts'),
  dataSource.indexOf('export const testimonials')
);

const categorySlugs = [...catSection.matchAll(/\bid:\s*'cat-\d+'[\s\S]*?\bslug:\s*'([^']+)'/g)].map(
  (m) => m[1]
);

const productEntries = [];
for (const block of prodSection.split(/\bid:\s*'prod-\d+'/).slice(1)) {
  const slug = block.match(/\bslug:\s*'([^']+)'/)?.[1];
  const status = block.match(/\bstatus:\s*'([^']+)'/)?.[1];
  const updated = block.match(/\bupdated_at:\s*'([^']+)'/)?.[1];
  if (slug && status === 'active') {
    productEntries.push({
      url: `${baseUrl}/product/${slug}`,
      lastmod: (updated || today).slice(0, 10),
      changefreq: 'weekly',
      priority: '0.8',
    });
  }
}

const blogEntries = [];
for (const block of blogSection.split(/\bid:\s*'blog-\d+'/).slice(1)) {
  const slug = block.match(/\bslug:\s*'([^']+)'/)?.[1];
  const pub = block.match(/\bis_published:\s*(true|false)/)?.[1];
  const updated = block.match(/\bupdated_at:\s*'([^']+)'/)?.[1];
  if (slug && pub === 'true') {
    blogEntries.push({
      url: `${baseUrl}/blog/${slug}`,
      lastmod: (updated || today).slice(0, 10),
      changefreq: 'monthly',
      priority: '0.75',
    });
  }
}

const staticEntries = [
  { url: `${baseUrl}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
  { url: `${baseUrl}/shop/all`, lastmod: today, changefreq: 'daily', priority: '0.9' },
  { url: `${baseUrl}/new-arrivals`, lastmod: today, changefreq: 'daily', priority: '0.9' },
  { url: `${baseUrl}/best-sellers`, lastmod: today, changefreq: 'daily', priority: '0.9' },
  { url: `${baseUrl}/collections`, lastmod: today, changefreq: 'weekly', priority: '0.85' },
  { url: `${baseUrl}/blog`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
  { url: `${baseUrl}/about`, lastmod: today, changefreq: 'monthly', priority: '0.7' },
  { url: `${baseUrl}/contact`, lastmod: today, changefreq: 'monthly', priority: '0.7' },
  { url: `${baseUrl}/policies`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
];

const categoryEntries = categorySlugs.map((slug) => ({
  url: `${baseUrl}/shop/${slug}`,
  lastmod: today,
  changefreq: 'daily',
  priority: '0.85',
}));

const allEntries = [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];

const escapeXml = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...allEntries.map(
    (item) =>
      `  <url>\n    <loc>${escapeXml(item.url)}</loc>\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const robotsTxt = [
  'User-Agent: *',
  'Allow: /',
  'Disallow: /admin/',
  'Disallow: /api/',
  'Disallow: /account/',
  'Disallow: /cart',
  'Disallow: /checkout',
  'Disallow: /wishlist',
  'Disallow: /order-confirmation',
  'Disallow: /login',
  'Disallow: /register',
  '',
  `Sitemap: ${baseUrl}/sitemap.xml`,
  `Sitemap: ${baseUrl}/store-sitemap.xml`,
  '',
].join('\n');

const publicDir = path.join(root, 'public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'store-sitemap.xml'), xml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Generated static sitemap.xml & store-sitemap.xml (${allEntries.length} URLs) and robots.txt for ${baseUrl}`);
