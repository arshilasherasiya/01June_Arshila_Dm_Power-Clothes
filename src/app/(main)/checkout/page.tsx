'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Truck, CreditCard, Smartphone, Banknote, AlertCircle } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { INDIAN_STATES } from '@/config/site';
import { formatPrice } from '@/data';
import { beginCheckout, addPaymentInfo } from '@/lib/analytics';
import toast from 'react-hot-toast';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const mounted = useHasMounted();
  const {
    items,
    couponCode,
    getSubtotal,
    getCouponDiscount,
    getShipping,
    getTotal,
    clearCart,
  } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'online'>('cod');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pin_code: '',
  });

  const trackedCheckoutRef = useRef(false);

  useEffect(() => {
    if (mounted && items.length > 0 && !trackedCheckoutRef.current) {
      trackedCheckoutRef.current = true;
      beginCheckout(
        getTotal(),
        items.map((i) => ({
          id: i.product.id,
          name: i.product.name,
          price: i.product.discounted_price ?? i.product.price,
          quantity: i.quantity,
        }))
      );
    }
  }, [mounted, items, getTotal]);

  if (!mounted) {
    return (
      <div className="pt-32 pb-20 bg-beige min-h-screen container-custom section-padding">
        <div className="h-96 skeleton rounded-xl" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 bg-beige min-h-screen">
        <div className="container-custom section-padding max-w-lg mx-auto text-center bg-white p-12 rounded-xl shadow-soft">
          <h1 className="font-heading text-2xl text-charcoal mb-3">Your bag is empty</h1>
          <p className="text-sm text-primary-500 mb-6">
            Add items to your shopping bag before proceeding to checkout.
          </p>
          <Link href="/shop/all" className="btn-primary">
            Explore Store
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const couponDiscount = getCouponDiscount();
  const shipping = getShipping();
  const total = getTotal();

  const orderLinesPayload = items.map((i) => ({
    productId: i.product.id,
    quantity: i.quantity,
    size: i.size,
    colorName: i.color.name,
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    addPaymentInfo(total, paymentMethod);

    try {
      if (paymentMethod === 'cod') {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentMethod: 'cod',
            shippingAddress: form,
            items: orderLinesPayload,
            couponCode,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.order) {
          setErrorMessage(data.error || 'Could not place your order.');
          toast.error(data.error || 'Order validation failed.');
          setSubmitting(false);
          return;
        }

        clearCart();
        router.push(`/order-confirmation?orderId=${encodeURIComponent(data.order.id)}`);
        return;
      }

      // UPI or Online Payment -> Real Razorpay integration (NEVER simulated!)
      const checkoutRes = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethod,
          shippingAddress: form,
          items: orderLinesPayload,
          couponCode,
        }),
      });
      const checkoutData = await checkoutRes.json();

      if (!checkoutRes.ok) {
        setErrorMessage(
          checkoutData.error ||
            'Online payment could not be initialized. Please check Razorpay configuration or select Cash on Delivery.'
        );
        toast.error('Payment initialization failed');
        setSubmitting(false);
        return;
      }

      if (!razorpayLoaded || typeof window.Razorpay !== 'function') {
        setErrorMessage('Razorpay checkout script is still loading. Please try again in a moment.');
        setSubmitting(false);
        return;
      }

      const options: Record<string, unknown> = {
        key: checkoutData.keyId,
        amount: checkoutData.amount,
        currency: checkoutData.currency,
        name: 'POWER CLOTHES',
        description: 'Women’s Fashion Order',
        order_id: checkoutData.razorpayOrderId,
        prefill: {
          name: form.full_name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: '#171717' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                shippingAddress: form,
                items: orderLinesPayload,
                couponCode,
                paymentMethod,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              setErrorMessage(verifyData.error || 'Payment verification failed.');
              setSubmitting(false);
              return;
            }
            clearCart();
            router.push(`/order-confirmation?orderId=${encodeURIComponent(verifyData.order.id)}`);
          } catch {
            setErrorMessage('Error verifying payment signature.');
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      setErrorMessage('Network error during checkout. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 md:pt-36 pb-20 bg-beige min-h-screen">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setRazorpayLoaded(true)}
      />

      <div className="container-custom section-padding">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-rose text-xs tracking-[0.3em] uppercase mb-1">Secure Checkout</p>
            <h1 className="font-heading text-3xl md:text-4xl text-charcoal">Complete Your Order</h1>
          </div>
          <span className="inline-flex items-center gap-2 text-xs text-primary-500">
            <Lock size={14} className="text-rose" /> 256-Bit Encrypted Checkout
          </span>
        </div>

        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3.5 rounded-lg flex items-start gap-2.5 text-sm">
            <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Shipping & Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Customer & Address */}
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-soft space-y-5">
              <h2 className="font-heading text-xl text-charcoal border-b border-beige-200 pb-3">
                1. Shipping Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="input-field"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    Shipping Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House/Flat No., Building, Street, Area"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Mumbai"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    State *
                  </label>
                  <select
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="input-field"
                    required
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    pattern="\d{6}"
                    value={form.pin_code}
                    onChange={(e) => setForm({ ...form, pin_code: e.target.value.replace(/\D/g, '') })}
                    placeholder="6-digit PIN code"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-soft space-y-4">
              <h2 className="font-heading text-xl text-charcoal border-b border-beige-200 pb-3">
                2. Payment Method
              </h2>

              <label
                className={`flex items-start gap-3.5 p-4 border rounded-lg cursor-pointer transition-colors ${
                  paymentMethod === 'cod' ? 'border-primary bg-beige-50' : 'border-beige-200'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 text-primary focus:ring-rose"
                />
                <Banknote size={20} className="text-rose mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm text-charcoal">Cash on Delivery (COD)</p>
                  <p className="text-xs text-primary-500 mt-0.5">
                    Pay in cash or UPI upon delivery at your doorstep.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-4 border rounded-lg cursor-pointer transition-colors ${
                  paymentMethod === 'upi' ? 'border-primary bg-beige-50' : 'border-beige-200'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                  className="mt-1 text-primary focus:ring-rose"
                />
                <Smartphone size={20} className="text-rose mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm text-charcoal">UPI (Google Pay, PhonePe, Paytm via Razorpay)</p>
                  <p className="text-xs text-primary-500 mt-0.5">
                    Verified instant UPI payment powered by Razorpay.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-4 border rounded-lg cursor-pointer transition-colors ${
                  paymentMethod === 'online' ? 'border-primary bg-beige-50' : 'border-beige-200'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'online'}
                  onChange={() => setPaymentMethod('online')}
                  className="mt-1 text-primary focus:ring-rose"
                />
                <CreditCard size={20} className="text-rose mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm text-charcoal">Online Payment (Cards / Netbanking / Wallets)</p>
                  <p className="text-xs text-primary-500 mt-0.5">
                    Secured by Razorpay with cryptographic payment verification.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-xl shadow-soft space-y-5 sticky top-28">
            <h2 className="font-heading text-xl text-charcoal border-b border-beige-200 pb-3">
              Order Summary ({items.reduce((a, b) => a + b.quantity, 0)} items)
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 text-sm">
                  <div className="relative w-14 h-16 bg-beige-100 rounded overflow-hidden flex-shrink-0">
                    <Image src={item.product.images[0]} alt={item.product.name} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-charcoal truncate">{item.product.name}</p>
                    <p className="text-xs text-primary-400">
                      Size {item.size} &middot; {item.color.name} &middot; Qty {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium text-charcoal">
                    {formatPrice((item.product.discounted_price ?? item.product.price) * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-beige-200 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-primary-500">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({couponCode})</span>
                  <span>-{formatPrice(couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-primary-500">Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-semibold border-t border-beige-200 pt-4">
              <span>Total Payable</span>
              <span>{formatPrice(total)}</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full justify-center py-4 disabled:opacity-60"
            >
              {submitting
                ? 'Processing...'
                : paymentMethod === 'cod'
                  ? `Place COD Order (${formatPrice(total)})`
                  : `Pay Securely (${formatPrice(total)})`}
            </button>

            <div className="flex items-center justify-center gap-4 text-xs text-primary-400 pt-1">
              <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-rose" /> Authentic Quality</span>
              <span className="flex items-center gap-1"><Truck size={14} className="text-rose" /> Pan-India Delivery</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
