import type { Metadata } from 'next';
import { listCategories, listProducts } from '@/lib/store-data';
import { ShopListingClient } from '@/components/shop/ShopListingClient';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'New Arrivals — Latest Women’s Fashion',
  description:
    'Shop the latest new arrivals in women’s clothing at POWER CLOTHES — fresh ethnic wear, western tops, dresses, co-ord sets, and seasonal picks.',
  alternates: { canonical: '/new-arrivals' },
  openGraph: {
    type: 'website',
    url: '/new-arrivals',
    title: 'New Arrivals — Latest Women’s Fashion | POWER CLOTHES',
    description:
      'Shop the latest new arrivals in women’s clothing at POWER CLOTHES — fresh ethnic wear, western tops, dresses, co-ord sets, and seasonal picks.',
  },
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
