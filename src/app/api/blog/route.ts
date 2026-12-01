import { NextRequest, NextResponse } from 'next/server';
import { listBlogPosts } from '@/lib/store-data';
import { requireAdmin } from '@/lib/auth';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search')?.toLowerCase();
  const includeAllParam = searchParams.get('includeAll') === '1';

  let includeDrafts = false;
  if (includeAllParam) {
    const { errorResponse } = await requireAdmin();
    if (!errorResponse) includeDrafts = true;
  }

  let posts = await listBlogPosts(includeDrafts);
  if (category && category !== 'all') {
    posts = posts.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.excerpt.toLowerCase().includes(search) ||
        p.tags.some((t) => t.toLowerCase().includes(search))
    );
  }
  return NextResponse.json({ posts });
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    if (!body.title || !body.content || !body.category) {
      return NextResponse.json(
        { error: 'Title, category, and content are required.' },
        { status: 400 }
      );
    }

    const slug =
      body.slug ||
      String(body.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });

    const { data, error } = await db
      .from('blog_posts')
      .insert({
        title: String(body.title).trim(),
        slug,
        excerpt: String(body.excerpt || ''),
        content: String(body.content),
        featured_image: String(body.featured_image || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80'),
        author: String(body.author || 'POWER Editorial'),
        category: String(body.category),
        tags: Array.isArray(body.tags) ? body.tags : [],
        is_published: body.is_published !== false,
        published_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ post: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create blog post' },
      { status: 500 }
    );
  }
}
