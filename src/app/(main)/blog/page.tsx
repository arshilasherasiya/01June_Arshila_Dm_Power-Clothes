import type { Metadata } from 'next';
import { listBlogPosts } from '@/lib/store-data';
import { BlogListingClient } from '@/components/blog/BlogListingClient';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'POWER Fashion Journal — Trends, Styling Tips & Guides',
  description:
    'Read fashion articles, ethnic wear styling guides, capsule wardrobe tips, and seasonal outfit inspiration on the POWER CLOTHES blog.',
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: '/blog',
    title: 'POWER Fashion Journal — Trends, Styling Tips & Guides | POWER CLOTHES',
    description:
      'Read fashion articles, ethnic wear styling guides, capsule wardrobe tips, and seasonal outfit inspiration on the POWER CLOTHES blog.',
  },
};

export default async function BlogPage() {
  const posts = await listBlogPosts(false);
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
        ]}
      />
      <BlogListingClient posts={posts} />
    </>
  );
}
