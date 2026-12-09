import type { Metadata } from 'next';
import { listCategories, listProducts } from '@/lib/store-data';
import { ShopListingClient } from '@/components/shop/ShopListingClient';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

const description =
  'Shop bestselling women’s clothing at POWER CLOTHES — top-rated embroidered kurtis, silk kurta sets, wrap dresses, slim fit jeans, and party wear.';

export const metadata: Metadata = {
  title: 'Best Sellers — Popular Women’s Fashion',
  description,
  alternates: { canonical: '/best-sellers' },
  openGraph: {
    type: 'website',
    url: '/best-sellers',
    title: 'Best Sellers — Popular Women’s Fashion | POWER CLOTHES',
    description,
  },
};

export default async function BestSellersPage() {
  const [allCategories, allProducts] = await Promise.all([
    listCategories(),
    listProducts({ sort: 'popularity' }),
  ]);

  const bestSellers = allProducts.filter((p) => p.is_bestseller);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Best Sellers', url: '/best-sellers' },
        ]}
      />
      <ShopListingClient
        initialProducts={bestSellers}
        categories={allCategories}
        pageTitle="Best Sellers"
        pageDescription="Customer-favourite women’s ethnic wear, western staples, and party outfits loved across India."
        bannerImage="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
        initialSort="popularity"
        breadcrumbLabel="Best Sellers"
      />
    </>
  );
}
