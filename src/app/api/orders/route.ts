import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, requireAdmin } from '@/lib/auth';
import { createOrderRecord } from '@/lib/store-data';
import { calculateServerOrderTotals, validateShippingAddress } from '@/lib/order-calc';
import { createServiceRoleSupabaseClient, createServerSupabaseClient, isSupabaseServerConfigured } from '@/lib/supabase/server';

export async function GET() {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ orders: [] });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const db =
    user.role === 'admin'
      ? createServiceRoleSupabaseClient() || (await createServerSupabaseClient())
      : await createServerSupabaseClient();

  if (!db) return NextResponse.json({ orders: [] });

  let query = db.from('orders').select('*, order_items(*)').order('created_at', { ascending: false });
  if (user.role !== 'admin') {
    query = query.eq('user_id', user.id);
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ orders: data || [] });
}

// Create Cash on Delivery (COD) order ONLY — online/UPI orders must go through /api/checkout + /api/payment/verify
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const paymentMethod = body.paymentMethod;
    if (paymentMethod !== 'cod') {
      return NextResponse.json(
        { error: 'Online and UPI payments require Razorpay verification via /api/checkout.' },
        { status: 400 }
      );
    }

    const addressError = validateShippingAddress(body.shippingAddress || {});
    if (addressError) {
      return NextResponse.json({ error: addressError }, { status: 400 });
    }

    const totals = await calculateServerOrderTotals(body.items || [], body.couponCode);
    if (totals.error) {
      return NextResponse.json({ error: totals.error }, { status: 400 });
    }

    const user = await getCurrentUser();
    const orderNumber = `PWR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const result = await createOrderRecord({
      orderNumber,
      userId: user?.id || null,
      items: totals.items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      paymentId: null,
      shippingAddress: body.shippingAddress,
      couponCode: totals.appliedCoupon,
    });

    if (!result.order || result.error) {
      return NextResponse.json(
        { error: result.error || 'Failed to place order.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        order: result.order,
        persistedToDb: result.persistedToDb,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Order creation failed' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id, status } = await request.json();
    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });

    const { data, error } = await db
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .or(`id.eq.${id},order_number.eq.${id}`)
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ order: data });
  } catch {
    return NextResponse.json({ error: 'Failed to update order status' }, { status: 500 });
  }
}
