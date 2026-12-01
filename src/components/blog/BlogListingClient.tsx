'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { BlogPost } from '@/types';

const BLOG_CATEGORIES = [
  'All',
  'Fashion Trends',
  'Styling Tips',
  'Ethnic Fashion',
  'Western Fashion',
  'Outfit Inspiration',
  'Seasonal Fashion',
];

export function BlogListingClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' ||
        post.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <div className="pt-28 md:pt-32 pb-20 bg-beige min-h-screen">
      {/* Header Banner */}
      <section className="bg-primary text-white py-14 md:py-20">
        <div className="container-custom section-padding text-center">
          <p className="text-rose-200 text-xs tracking-[0.35em] uppercase mb-3">POWER Journal</p>
          <h1 className="font-heading text-3xl md:text-5xl mb-4">Style Stories &amp; Fashion Guides</h1>
          <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto">
            Explore outfit inspiration, ethnic styling tips, seasonal wardrobe transitions, and modern fashion perspectives.
          </p>
        </div>
      </section>

      <div className="container-custom section-padding pt-10">
        {/* Search & Category Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-10">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full transition-colors ${
                  selectedCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-white text-charcoal hover:bg-beige-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="input-field pl-10 py-2.5"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-soft">
            <h2 className="font-heading text-2xl text-charcoal mb-2">No articles found</h2>
            <p className="text-sm text-primary-500">Try a different keyword or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-soft card-hover flex flex-col"
              >
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-beige-100">
                  <Image
                    src={post.featured_image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-rose font-semibold">
                      {post.category}
                    </span>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="font-heading text-xl text-charcoal hover:text-rose transition-colors mt-2 mb-3">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-primary-500 line-clamp-3 mb-4">{post.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-beige-100 flex items-center justify-between text-xs text-primary-400">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {new Date(post.published_at).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-primary font-medium hover:text-rose inline-flex items-center gap-1"
                    >
                      Read <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
