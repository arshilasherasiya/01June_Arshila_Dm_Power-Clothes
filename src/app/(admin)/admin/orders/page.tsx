'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatPrice } from '@/data';
import toast from 'react-hot-toast';

interface AdminOrderRow {
  id: string;
  order_number: string;
  customer_email: string;
  total: number;
  status: string;
  payment_method: string;
  payment_status: string;
  created_at: string;
}

const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data.orders || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      toast.error('Failed to update order status');
      return;
    }
    toast.success(`Order updated to ${status}`);
    loadOrders();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Order Management</h1>
        <p className="text-sm text-primary-500 mt-1">Track customer orders, payment verification, and fulfillment status.</p>
      </div>

      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        {loading ? (
          <div className="p-8"><div className="h-40 skeleton rounded" /></div>
        ) : orders.length === 0 ? (
          <div className="p-10 text-center text-sm text-primary-500">
            No orders found in the database yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-beige-50 border-b border-beige-200 text-xs uppercase text-primary-500">
                  <th className="py-3.5 px-4">Order ID</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-100">
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="py-3 px-4 font-medium">
                      <Link href={`/admin/orders/${ord.id}`} className="text-rose hover:underline">
                        {ord.order_number || ord.id.slice(0, 8)}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-primary-600">{ord.customer_email}</td>
                    <td className="py-3 px-4 text-xs text-primary-500">
                      {new Date(ord.created_at).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span className="uppercase">{ord.payment_method}</span> &middot;{' '}
                      <span className="capitalize">{ord.payment_status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={ord.status}
                        onChange={(e) => updateStatus(ord.id, e.target.value)}
                        className="border border-beige-300 rounded px-2.5 py-1 text-xs capitalize bg-white"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">{formatPrice(Number(ord.total))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
