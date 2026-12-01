import { NextRequest, NextResponse } from 'next/server';
import { listProducts, listBlogPosts } from '@/lib/store-data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim();

  if (!q) {
    return NextResponse.json({ products: [], posts: [] });
  }

  const matchedProducts = await listProducts({ search: q });
  const allPosts = await listBlogPosts(false);
  const lower = q.toLowerCase();
  const matchedPosts = allPosts.filter(
    (p) =>
      p.title.toLowerCase().includes(lower) ||
      p.excerpt.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower)
  );

  return NextResponse.json({ products: matchedProducts, posts: matchedPosts });
}
