import type { Metadata } from 'next';
import { listCategories, listProducts } from '@/lib/store-data';
import { ShopListingClient } from '@/components/shop/ShopListingClient';

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export const metadata: Metadata = {
  title: 'Search Women’s Fashion',
  description: 'Search POWER CLOTHES for kurtis, kurta sets, dresses, sarees, jumpsuits, co-ord sets, and more.',
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams;
  const [categories, products] = await Promise.all([listCategories(), listProducts()]);

  return (
    <ShopListingClient
      initialProducts={products}
      categories={categories}
      pageTitle={q ? `Search Results for "${q}"` : 'Search Catalog'}
      pageDescription={
        q
          ? `Showing curated women’s fashion styles matching "${q}".`
          : 'Browse and filter all POWER CLOTHES styles.'
      }
      initialSearch={q}
      breadcrumbLabel="Search"
    />
  );
}
