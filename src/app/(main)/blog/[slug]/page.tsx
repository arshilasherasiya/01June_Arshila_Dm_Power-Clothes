import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, User, ChevronRight, ArrowLeft } from 'lucide-react';
import { getBlogPostBySlug, listBlogPosts } from '@/lib/store-data';
import { ShareButtons } from '@/components/blog/ShareButtons';
import { ArticleSchema, BreadcrumbSchema } from '@/components/seo/StructuredData';
import { clampMetaDescription } from '@/lib/seo';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found', robots: { index: false, follow: false } };
  }

  const description = clampMetaDescription(post.excerpt);
  return {
    title: post.title,
    description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      url: `/blog/${post.slug}`,
      title: post.title,
      description,
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [post.author],
      images: post.featured_image ? [{ url: post.featured_image, alt: post.title }] : undefined,
    },
  };
}

function renderMarkdownBlocks(markdown: string) {
  const lines = markdown.trim().split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: number) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${keyBase}`} className="list-disc pl-6 space-y-1.5 text-primary-600 mb-5">
          {listItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      return;
    }
    if (line === '---') {
      flushList(idx);
      elements.push(<hr key={idx} className="my-8 border-beige-200" />);
      return;
    }
    if (line.startsWith('## ')) {
      flushList(idx);
      elements.push(
        <h2 key={idx} className="font-heading text-2xl md:text-3xl text-charcoal mt-8 mb-3">
          {line.slice(3)}
        </h2>
      );
      return;
    }
    if (line.startsWith('### ')) {
      flushList(idx);
      elements.push(
        <h3 key={idx} className="font-heading text-xl text-charcoal mt-6 mb-2">
          {line.slice(4)}
        </h3>
      );
      return;
    }
    if (line.startsWith('- ') || /^\d+\.\s/.test(line)) {
      listItems.push(line.replace(/^(-\s|\d+\.\s)/, ''));
      return;
    }
    flushList(idx);
    const formatted = line
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
    elements.push(
      <p
        key={idx}
        className="text-base text-primary-600 leading-relaxed mb-4"
        dangerouslySetInnerHTML={{ __html: formatted }}
      />
    );
  });

  flushList(lines.length + 1);
  return elements;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const allPosts = await listBlogPosts(false);
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="pt-28 md:pt-32 pb-20 bg-white min-h-screen">
      <ArticleSchema post={post} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />

      <article className="container-custom section-padding max-w-4xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-primary-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-rose">Home</Link>
          <ChevronRight size={12} />
          <Link href="/blog" className="hover:text-rose">Blog</Link>
          <ChevronRight size={12} />
          <span className="text-charcoal">{post.category}</span>
        </nav>

        <span className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
          {post.category}
        </span>

        <h1 className="font-heading text-3xl md:text-5xl text-charcoal mt-3 mb-5 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-beige-200 text-xs text-primary-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><User size={14} className="text-rose" /> {post.author}</span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-rose" />{' '}
              {new Date(post.published_at).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
          <ShareButtons title={post.title} slug={post.slug} />
        </div>

        <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-beige-100 mb-8">
          <Image src={post.featured_image} alt={post.title} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
        </div>

        {/* Intro / Excerpt */}
        <p className="text-lg text-charcoal font-accent italic leading-relaxed bg-beige-50 p-6 rounded-xl border-l-4 border-rose mb-8">
          {post.excerpt}
        </p>

        {/* Body */}
        <div className="max-w-none">{renderMarkdownBlocks(post.content)}</div>

        {/* Keywords / Tags */}
        {post.tags.length > 0 && (
          <div className="mt-10 pt-6 border-t border-beige-200 flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-primary-400 mr-2">Topics:</span>
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-beige-100 text-charcoal text-xs rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-rose hover:underline">
            <ArrowLeft size={15} /> Back to All Articles
          </Link>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="container-custom section-padding mt-20 pt-12 border-t border-beige-200">
          <h2 className="font-heading text-2xl md:text-3xl text-charcoal mb-8">Related Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/blog/${item.slug}`}
                className="group bg-beige-50 rounded-xl overflow-hidden shadow-soft card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.featured_image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-wider text-rose font-semibold mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-heading text-lg text-charcoal group-hover:text-rose transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
