import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductDetails, listProducts, listReviewsForProduct } from '@/lib/store-data';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';
import { BreadcrumbSchema, ProductSchema } from '@/components/seo/StructuredData';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductDetails(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} | POWER CLOTHES`,
      description: product.description,
      images: product.images.length > 0 ? [{ url: product.images[0], alt: product.name }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductDetails(slug);

  if (!product) {
    notFound();
  }

  const [categoryProducts, reviews] = await Promise.all([
    listProducts({ category: product.category }),
    listReviewsForProduct(product.id),
  ]);

  const relatedProducts = categoryProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <ProductSchema product={product} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Shop', url: '/shop/all' },
          { name: product.category.replace(/-/g, ' '), url: `/shop/${product.category}` },
          { name: product.name, url: `/product/${product.slug}` },
        ]}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        initialReviews={reviews}
      />
    </>
  );
}
