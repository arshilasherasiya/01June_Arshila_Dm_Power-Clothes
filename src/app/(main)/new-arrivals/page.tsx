import type { Metadata } from 'next';
import { listCategories, listProducts } from '@/lib/store-data';
import { ShopListingClient } from '@/components/shop/ShopListingClient';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'New Arrivals — Latest Women’s Fashion',
  description:
    'Discover the newest arrivals at POWER CLOTHES. Fresh silhouettes in ethnic wear, western wear, party dresses, and seasonal fashion.',
  alternates: { canonical: '/new-arrivals' },
};

export default async function NewArrivalsPage() {
  const [allCategories, allProducts] = await Promise.all([
    listCategories(),
    listProducts({ sort: 'newest' }),
  ]);

  const arrivals = allProducts.filter((p) => p.is_new_arrival);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'New Arrivals', url: '/new-arrivals' },
        ]}
      />
      <ShopListingClient
        initialProducts={arrivals}
        categories={allCategories}
        pageTitle="New Arrivals"
        pageDescription="Fresh from our design studio — discover the latest women’s fashion pieces crafted to elevate your wardrobe."
        bannerImage="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80"
        initialSort="newest"
        breadcrumbLabel="New Arrivals"
      />
    </>
  );
}
