import { NextRequest, NextResponse } from 'next/server';
import { listProducts } from '@/lib/store-data';
import { requireAdmin } from '@/lib/auth';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const subcategory = searchParams.get('subcategory') || undefined;
    const sizes = searchParams.get('sizes')?.split(',').filter(Boolean);
    const colors = searchParams.get('colors')?.split(',').filter(Boolean);
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const discount = searchParams.get('discount') ? Number(searchParams.get('discount')) : undefined;
    const availability = (searchParams.get('availability') as 'in_stock' | 'out_of_stock') || undefined;
    const sort = (searchParams.get('sort') as 'recommended' | 'newest' | 'popularity' | 'price_asc' | 'price_desc') || undefined;
    const search = searchParams.get('search') || undefined;
    const includeAllParam = searchParams.get('includeAll') === '1';

    let includeInactive = false;
    if (includeAllParam) {
      const { errorResponse } = await requireAdmin();
      if (!errorResponse) includeInactive = true;
    }

    const results = await listProducts({
      category,
      subcategory,
      sizes,
      colors,
      minPrice,
      maxPrice,
      discount,
      availability,
      sort,
      search,
      includeInactive,
    });

    return NextResponse.json({ products: results, total: results.length });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const { name, price, category, sku } = body;
    if (!name || !price || !category || !sku) {
      return NextResponse.json(
        { error: 'Missing required fields: name, price, category, sku.' },
        { status: 400 }
      );
    }

    const slug =
      body.slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (!db) {
      return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
    }

    const regularPrice = Number(body.price);
    const discountedPrice = body.discounted_price ? Number(body.discounted_price) : null;
    const discountPct =
      discountedPrice && regularPrice > discountedPrice
        ? Math.round(((regularPrice - discountedPrice) / regularPrice) * 100)
        : body.discount_percentage
          ? Number(body.discount_percentage)
          : null;

    const { data, error } = await db
      .from('products')
      .insert({
        name: String(name).trim(),
        slug,
        description: String(body.description || '').trim(),
        detailed_description: String(body.detailed_description || body.description || '').trim(),
        price: regularPrice,
        discounted_price: discountedPrice,
        discount_percentage: discountPct,
        category: String(category),
        subcategory: String(body.subcategory || ''),
        sku: String(sku).trim(),
        sizes: Array.isArray(body.sizes) ? body.sizes : ['S', 'M', 'L', 'XL'],
        colors: Array.isArray(body.colors) ? body.colors : [{ name: 'Black', hex: '#171717' }],
        images: Array.isArray(body.images) && body.images.length > 0 ? body.images : ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80'],
        stock: Number(body.stock ?? 0),
        status: body.status || 'active',
        is_featured: Boolean(body.is_featured),
        is_new_arrival: Boolean(body.is_new_arrival),
        is_bestseller: Boolean(body.is_bestseller),
        fabric: String(body.fabric || ''),
        fit: String(body.fit || ''),
        care_instructions: String(body.care_instructions || ''),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ product: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create product' },
      { status: 500 }
    );
  }
}
