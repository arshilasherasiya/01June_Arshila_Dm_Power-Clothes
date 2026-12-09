import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { listCategories, listProducts } from '@/lib/store-data';
import { ShopListingClient } from '@/components/shop/ShopListingClient';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

interface ShopCategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ sub?: string; sort?: string; discount?: string; q?: string }>;
}

export async function generateMetadata({ params }: ShopCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const allCategories = await listCategories();

  if (category === 'all') {
    const title = 'Shop All Women’s Clothing Online';
    const description =
      'Explore the full POWER CLOTHES women’s fashion collection online — shop ethnic kurtis, western dresses, casual wear, party gowns, and sarees.';
    return {
      title,
      description,
      alternates: { canonical: '/shop/all' },
      openGraph: {
        type: 'website',
        url: '/shop/all',
        title: `${title} | POWER CLOTHES`,
        description,
      },
    };
  }

  const found = allCategories.find((c) => c.slug === category);
  if (!found) {
    return { title: 'Collection Not Found', robots: { index: false, follow: false } };
  }

  const title = `${found.name} for Women`;
  return {
    title,
    description: found.description,
    alternates: { canonical: `/shop/${found.slug}` },
    openGraph: {
      type: 'website',
      url: `/shop/${found.slug}`,
      title: `${title} | POWER CLOTHES`,
      description: found.description,
      images: found.image
        ? [{ url: found.image, alt: `${found.name} for Women — POWER CLOTHES` }]
        : undefined,
    },
  };
}

export default async function ShopCategoryPage({ params, searchParams }: ShopCategoryPageProps) {
  const { category } = await params;
  const sp = await searchParams;
  const allCategories = await listCategories();

  const isAll = category === 'all';
  const currentCategory = isAll ? null : allCategories.find((c) => c.slug === category);

  if (!isAll && !currentCategory) {
    notFound();
  }

  const products = await listProducts(isAll ? {} : { category });
  const pageTitle = isAll ? 'All Collections' : currentCategory!.name;
  const pageDescription = isAll
    ? 'Explore our complete wardrobe of confident, elegant, and comfortable women’s clothing crafted for every moment.'
    : currentCategory!.description;
  const bannerImage = isAll
    ? 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80'
    : currentCategory!.image;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Shop', url: '/shop/all' },
          ...(currentCategory ? [{ name: currentCategory.name, url: `/shop/${currentCategory.slug}` }] : []),
        ]}
      />
      <ShopListingClient
        initialProducts={products}
        categories={allCategories}
        currentCategory={currentCategory}
        pageTitle={pageTitle}
        pageDescription={pageDescription}
        bannerImage={bannerImage}
        initialSubcategory={sp.sub || ''}
        initialSort={sp.sort || 'recommended'}
        initialDiscount={sp.discount ? Number(sp.discount) : 0}
        initialSearch={sp.q || ''}
        breadcrumbLabel={isAll ? 'All' : currentCategory!.name}
      />
    </>
  );
}
