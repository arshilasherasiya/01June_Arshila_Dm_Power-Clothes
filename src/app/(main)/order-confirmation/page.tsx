'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Package, AlertCircle, ArrowRight } from 'lucide-react';
import { Order } from '@/types';
import { formatPrice } from '@/data';
import { purchase } from '@/lib/analytics';

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError('No order reference found.');
      setLoading(false);
      return;
    }

    fetch(`/api/orders/${encodeURIComponent(orderId)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.order) {
          throw new Error(data.error || 'Order record not found.');
        }
        setOrder(data.order);

        // Fire verified purchase conversion event once per order
        const trackedKey = `power_tracked_purchase_${data.order.id}`;
        if (!sessionStorage.getItem(trackedKey)) {
          purchase(
            data.order.id,
            Number(data.order.total),
            (data.order.items || []).map((i: Order['items'][number]) => ({
              id: i.product_id,
              name: i.product_name,
              price: Number(i.discounted_price ?? i.price),
              quantity: i.quantity,
            })),
            Number(data.order.shipping || 0)
          );
          sessionStorage.setItem(trackedKey, '1');
        }
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load order'))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-xl shadow-soft text-center">
        <div className="h-32 skeleton rounded-lg" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-xl mx-auto bg-white p-10 rounded-xl shadow-soft text-center">
        <AlertCircle size={44} className="text-rose mx-auto mb-4" />
        <h1 className="font-heading text-2xl text-charcoal mb-2">Order Not Found</h1>
        <p className="text-sm text-primary-500 mb-6">
          {error || 'We could not locate this order confirmation.'}
        </p>
        <Link href="/shop/all" className="btn-primary">
          Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-soft">
      <div className="text-center border-b border-beige-200 pb-8 mb-8">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={36} className="text-emerald-600" />
        </div>
        <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">Thank You for Shopping With POWER</p>
        <h1 className="font-heading text-3xl md:text-4xl text-charcoal mb-2">Order Confirmed</h1>
        <p className="text-sm text-primary-500">
          Order Number: <strong className="text-charcoal">{order.id}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-sm">
        <div className="bg-beige-50 p-4 rounded-lg">
          <p className="text-xs uppercase tracking-wider text-primary-400 mb-2">Shipping To</p>
          <p className="font-semibold text-charcoal">{order.shipping_address.full_name}</p>
          <p className="text-primary-600">{order.shipping_address.address}</p>
          <p className="text-primary-600">
            {order.shipping_address.city}, {order.shipping_address.state} – {order.shipping_address.pin_code}
          </p>
          <p className="text-primary-600 mt-1">Phone: {order.shipping_address.phone}</p>
        </div>

        <div className="bg-beige-50 p-4 rounded-lg">
          <p className="text-xs uppercase tracking-wider text-primary-400 mb-2">Payment &amp; Status</p>
          <p className="text-charcoal">
            Method: <strong className="uppercase">{order.payment_method}</strong>
          </p>
          <p className="text-charcoal">
            Payment Status: <strong className="capitalize">{order.payment_status}</strong>
          </p>
          {order.payment_id && (
            <p className="text-xs text-primary-500 mt-1">Payment ID: {order.payment_id}</p>
          )}
          <p className="text-charcoal mt-1">
            Order Status: <strong className="capitalize">{order.status}</strong>
          </p>
        </div>
      </div>

      {/* Order Items */}
      <div className="space-y-3 border-b border-beige-200 pb-6 mb-6">
        <h2 className="font-heading text-lg flex items-center gap-2">
          <Package size={18} className="text-rose" /> Items Ordered
        </h2>
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between text-sm py-2">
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

      <div className="space-y-1.5 text-sm mb-8">
        <div className="flex justify-between">
          <span className="text-primary-500">Subtotal</span>
          <span>{formatPrice(order.subtotal)}</span>
        </div>
        {order.discount > 0 && (
          <div className="flex justify-between text-emerald-700">
            <span>Discount</span>
            <span>-{formatPrice(order.discount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-primary-500">Shipping</span>
          <span>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold pt-2 border-t border-beige-200">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/shop/all" className="btn-primary gap-2">
          Continue Shopping <ArrowRight size={15} />
        </Link>
        <Link href="/account" className="btn-secondary">
          View My Orders
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <div className="pt-28 md:pt-36 pb-20 bg-beige min-h-screen container-custom section-padding">
      <Suspense fallback={<div className="max-w-2xl mx-auto h-64 skeleton rounded-xl" />}>
        <OrderConfirmationContent />
      </Suspense>
    </div>
  );
}
