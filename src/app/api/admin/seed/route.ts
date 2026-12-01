import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { categories, products, blogPosts } from '@/data';

export async function POST() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
  if (!db) {
    return NextResponse.json({ error: 'Supabase database unavailable.' }, { status: 503 });
  }

  try {
    // 1. Parent categories first
    const parentRows = categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      image: c.image,
      parent_id: null,
    }));
    const { error: catErr } = await db
      .from('categories')
      .upsert(parentRows, { onConflict: 'id' });
    if (catErr) return NextResponse.json({ error: catErr.message }, { status: 400 });

    // 2. Subcategories
    const subRows = categories.flatMap((c) =>
      (c.subcategories || []).map((s) => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        description: s.description,
        image: s.image,
        parent_id: c.id,
      }))
    );
    if (subRows.length > 0) {
      const { error: subErr } = await db
        .from('categories')
        .upsert(subRows, { onConflict: 'id' });
      if (subErr) return NextResponse.json({ error: subErr.message }, { status: 400 });
    }

    // 3. Products
    const { error: prodErr } = await db
      .from('products')
      .upsert(products, { onConflict: 'id' });
    if (prodErr) return NextResponse.json({ error: prodErr.message }, { status: 400 });

    // 4. Blog posts
    const { error: blogErr } = await db
      .from('blog_posts')
      .upsert(blogPosts, { onConflict: 'id' });
    if (blogErr) return NextResponse.json({ error: blogErr.message }, { status: 400 });

    return NextResponse.json({
      seeded: true,
      counts: {
        categories: parentRows.length,
        subcategories: subRows.length,
        products: products.length,
        blogPosts: blogPosts.length,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Seed failed' },
      { status: 500 }
    );
  }
}
