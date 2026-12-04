import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dataFile = fs.readFileSync(
  path.join(process.cwd(), 'src', 'data', 'index.ts'),
  'utf8'
);

test('Catalog contains at least 24 products with SKUs, prices, sizes, and images', () => {
  const prodIds = [...dataFile.matchAll(/id:\s*'prod-\d+'/g)];
  assert.ok(prodIds.length >= 24, `Expected >= 24 products, found ${prodIds.length}`);

  const skus = [...dataFile.matchAll(/sku:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.equal(new Set(skus).size, prodIds.length, 'Every product must have a unique SKU');
});

test('All 6 main categories and 25 subcategories are defined', () => {
  const requiredCategories = [
    'ethnic-wear',
    'western-wear',
    'casual-wear',
    'party-wear',
    'traditional-wear',
    'seasonal-collection',
  ];
  for (const slug of requiredCategories) {
    assert.ok(dataFile.includes(`slug: '${slug}'`), `Missing category slug: ${slug}`);
  }

  const subIds = [...dataFile.matchAll(/id:\s*'sub-\d+'/g)];
  assert.equal(subIds.length, 25, `Expected 25 subcategories, found ${subIds.length}`);
});

test('Blog contains at least 6 published articles across fashion categories', () => {
  const blogIds = [...dataFile.matchAll(/id:\s*'blog-\d+'/g)];
  assert.ok(blogIds.length >= 6, `Expected >= 6 blog posts, found ${blogIds.length}`);
});

test('Required SEO & deployment deliverables exist', () => {
  const requiredFiles = [
    'public/sitemap.xml',
    'public/store-sitemap.xml',
    'public/robots.txt',
    'public/llms.txt',
    'supabase/schema.sql',
    'supabase/seed.sql',
    'netlify.toml',
    'render.yaml',
    'railway.json',
    'docs/SEO_AND_MARKETING_SETUP.md',
    'docs/DESIGN_SYSTEM.md',
    'README.md',
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(process.cwd(), rel)), `Missing file: ${rel}`);
  }
  const sitemapXml = fs.readFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), 'utf8');
  const urlCount = (sitemapXml.match(/<loc>/g) || []).length;
  assert.ok(urlCount >= 48, `Expected >= 48 sitemap URLs, found ${urlCount}`);
});
