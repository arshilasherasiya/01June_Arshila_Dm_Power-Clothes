import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
  if (!db) {
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }

  const [ordersRes, productsRes, customersRes] = await Promise.all([
    db.from('orders').select('*, order_items(*)').order('created_at', { ascending: false }),
    db.from('products').select('id, stock, status'),
    db.from('profiles').select('id, email, full_name, phone, role, created_at').eq('role', 'customer'),
  ]);

  const orders = ordersRes.data || [];
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  return NextResponse.json({
    totalOrders: orders.length,
    totalProducts: productsRes.data?.length || 0,
    totalCustomers: customersRes.data?.length || 0,
    totalRevenue,
    recentOrders: orders.slice(0, 10),
    customers: customersRes.data || [],
  });
}
