import { NextRequest, NextResponse } from 'next/server';
import { listCategories } from '@/lib/store-data';
import { requireAdmin } from '@/lib/auth';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const categories = await listCategories();
  return NextResponse.json({ categories });
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    if (!body.name || !body.slug) {
      return NextResponse.json({ error: 'Name and slug are required.' }, { status: 400 });
    }

    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (!db) {
      return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
    }

    const { data, error } = await db
      .from('categories')
      .insert({
        id: body.id || `cat-${Date.now()}`,
        name: String(body.name).trim(),
        slug: String(body.slug).trim(),
        description: String(body.description || ''),
        image: String(body.image || ''),
        parent_id: body.parent_id || null,
      })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ category: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create category' },
      { status: 500 }
    );
  }
}
