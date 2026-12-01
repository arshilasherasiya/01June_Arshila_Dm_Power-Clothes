import Link from 'next/link';
import { ShoppingCart, Package, Users, IndianRupee, AlertTriangle, ArrowRight } from 'lucide-react';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { listProducts } from '@/lib/store-data';
import { formatPrice } from '@/data';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
  const allProducts = await listProducts();

  let totalOrders = 0;
  let totalCustomers = 0;
  let totalRevenue = 0;
  let recentOrders: Array<{
    id: string;
    order_number: string;
    customer_email: string;
    total: number;
    status: string;
    payment_method: string;
    created_at: string;
  }> = [];

  if (db) {
    const [ordersRes, customersRes] = await Promise.all([
      db.from('orders').select('*').order('created_at', { ascending: false }),
      db.from('profiles').select('id').eq('role', 'customer'),
    ]);
    const orders = ordersRes.data || [];
    totalOrders = orders.length;
    totalCustomers = customersRes.data?.length || 0;
    totalRevenue = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
    recentOrders = orders.slice(0, 6);
  }

  const lowStockProducts = allProducts.filter((p) => p.stock <= 10);

  const statCards = [
    { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: IndianRupee, href: '/admin/orders' },
    { label: 'Total Orders', value: String(totalOrders), icon: ShoppingCart, href: '/admin/orders' },
    { label: 'Active Products', value: String(allProducts.length), icon: Package, href: '/admin/products' },
    { label: 'Registered Customers', value: String(totalCustomers), icon: Users, href: '/admin/customers' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-charcoal">Dashboard Overview</h1>
          <p className="text-sm text-primary-500 mt-1">
            Monitor sales, orders, inventory, and customer activity for POWER CLOTHES.
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-primary text-xs">
          + Add New Product
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="bg-white p-6 rounded-xl shadow-soft hover:shadow-card transition-shadow flex items-center justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-wider text-primary-400">{card.label}</p>
              <p className="font-heading text-2xl md:text-3xl text-charcoal mt-1">{card.value}</p>
            </div>
            <div className="w-11 h-11 rounded-full bg-rose/10 text-rose flex items-center justify-center">
              <card.icon size={20} />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Recent Orders */}
        <div className="xl:col-span-8 bg-white p-6 rounded-xl shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl text-charcoal">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs text-rose hover:underline flex items-center gap-1">
              View All <ArrowRight size={13} />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="text-sm text-primary-500 py-8 text-center">
              No orders recorded in the database yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-beige-200 text-xs uppercase text-primary-400">
                    <th className="py-3 pr-4">Order</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Method</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100">
                  {recentOrders.map((ord) => (
                    <tr key={ord.id}>
                      <td className="py-3 pr-4 font-medium">
                        <Link href={`/admin/orders/${ord.id}`} className="text-rose hover:underline">
                          {ord.order_number || ord.id.slice(0, 8)}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 text-primary-600">{ord.customer_email}</td>
                      <td className="py-3 pr-4 uppercase text-xs">{ord.payment_method}</td>
                      <td className="py-3 pr-4 capitalize">{ord.status}</td>
                      <td className="py-3 text-right font-semibold">{formatPrice(Number(ord.total))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Low Stock Inventory */}
        <div className="xl:col-span-4 bg-white p-6 rounded-xl shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl text-charcoal flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-600" /> Low Stock
            </h2>
            <Link href="/admin/products" className="text-xs text-rose hover:underline">
              Manage
            </Link>
          </div>
          {lowStockProducts.length === 0 ? (
            <p className="text-sm text-primary-500 py-6 text-center">All products are well stocked.</p>
          ) : (
            <div className="space-y-3">
              {lowStockProducts.slice(0, 6).map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm border-b border-beige-100 pb-2">
                  <div className="min-w-0 pr-2">
                    <p className="font-medium text-charcoal truncate">{p.name}</p>
                    <p className="text-xs text-primary-400">{p.sku}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-50 text-amber-800 text-xs font-semibold rounded">
                    {p.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Category Inventory & Catalog Breakdown */}
      <div className="bg-white p-6 rounded-xl shadow-soft">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-heading text-xl text-charcoal">Catalog Breakdown by Category</h2>
            <p className="text-xs text-primary-400 mt-0.5">Active SKUs and stock units across all collections</p>
          </div>
          <Link href="/admin/categories" className="text-xs text-rose hover:underline flex items-center gap-1">
            Categories <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from(
            allProducts.reduce((acc, p) => {
              const cur = acc.get(p.category) || { count: 0, stock: 0 };
              acc.set(p.category, { count: cur.count + 1, stock: cur.stock + p.stock });
              return acc;
            }, new Map<string, { count: number; stock: number }>())
          ).map(([cat, stats]) => {
            const pct = Math.min(100, Math.round((stats.count / Math.max(1, allProducts.length)) * 100));
            return (
              <div key={cat} className="p-4 rounded-lg bg-beige-50 border border-beige-200">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium capitalize text-charcoal">{cat.replace(/-/g, ' ')}</span>
                  <span className="text-xs text-primary-500">{stats.count} products &middot; {stats.stock} units</span>
                </div>
                <div className="w-full h-2 bg-beige-200 rounded-full overflow-hidden">
                  <div className="h-full bg-rose rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
