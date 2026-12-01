import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { listReviewsForProduct } from '@/lib/store-data';
import { createServerSupabaseClient, isSupabaseServerConfigured } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId');
  if (!productId) {
    return NextResponse.json({ error: 'productId is required' }, { status: 400 });
  }
  const reviews = await listReviewsForProduct(productId);
  return NextResponse.json({ reviews });
}

export async function POST(request: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json(
      { error: 'Please configure Supabase Auth to submit customer product reviews.' },
      { status: 503 }
    );
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Please sign in to leave a review.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const rating = Number(body.rating);
    const title = String(body.title || '').trim();
    const comment = String(body.comment || '').trim();
    const productId = String(body.productId || '').trim();

    if (!productId || !title || !comment || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Please provide a rating, title, and review.' }, { status: 400 });
    }

    const db = await createServerSupabaseClient();
    if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });

    const { data, error } = await db
      .from('product_reviews')
      .insert({
        product_id: productId,
        user_id: user.id,
        user_name: user.full_name || user.email.split('@')[0],
        rating,
        title,
        comment,
      })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ review: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
