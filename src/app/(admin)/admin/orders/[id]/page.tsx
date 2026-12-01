import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrderById } from '@/lib/store-data';
import { formatPrice } from '@/data';

export const dynamic = 'force-dynamic';

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/orders" className="text-xs text-rose hover:underline">
            &larr; Back to Orders
          </Link>
          <h1 className="font-heading text-3xl text-charcoal mt-1">Order {order.id}</h1>
        </div>
        <span className="px-3 py-1 bg-white rounded-full text-xs font-semibold uppercase shadow-soft">
          {order.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-soft text-sm space-y-1">
          <h2 className="font-heading text-lg mb-2">Customer &amp; Shipping</h2>
          <p className="font-semibold">{order.shipping_address.full_name}</p>
          <p>{order.shipping_address.email}</p>
          <p>{order.shipping_address.phone}</p>
          <p className="pt-2">{order.shipping_address.address}</p>
          <p>
            {order.shipping_address.city}, {order.shipping_address.state} – {order.shipping_address.pin_code}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-soft text-sm space-y-1.5">
          <h2 className="font-heading text-lg mb-2">Payment Details</h2>
          <p>Method: <strong className="uppercase">{order.payment_method}</strong></p>
          <p>Payment Status: <strong className="capitalize">{order.payment_status}</strong></p>
          {order.payment_id && <p>Razorpay ID: <code>{order.payment_id}</code></p>}
          {order.coupon_code && <p>Coupon: <strong>{order.coupon_code}</strong></p>}
          <p className="pt-2 text-base font-semibold">Total: {formatPrice(order.total)}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-soft">
        <h2 className="font-heading text-lg mb-4">Line Items</h2>
        <div className="divide-y divide-beige-100">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between text-sm">
              <div>
                <p className="font-medium text-charcoal">{item.product_name}</p>
                <p className="text-xs text-primary-400">
                  Size {item.size} &middot; {item.color} &middot; Qty {item.quantity}
                </p>
              </div>
              <span className="font-medium">
                {formatPrice((item.discounted_price ?? item.price) * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
