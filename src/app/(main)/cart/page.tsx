'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice } from '@/data';
import { siteConfig } from '@/config/site';
import toast from 'react-hot-toast';

export default function CartPage() {
  const mounted = useHasMounted();
  const {
    items,
    couponCode,
    removeItem,
    updateQuantity,
    updateVariant,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscount,
    getCouponDiscount,
    getShipping,
    getTotal,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState('');

  if (!mounted) {
    return (
      <div className="pt-32 pb-20 bg-beige min-h-screen container-custom section-padding">
        <div className="h-64 skeleton rounded-xl" />
      </div>
    );
  }

  const subtotal = getSubtotal();
  const productSavings = getDiscount();
  const couponDiscount = getCouponDiscount();
  const shipping = getShipping();
  const total = getTotal();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (res.ok) {
      toast.success(res.message);
      setCouponInput('');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="pt-28 md:pt-36 pb-20 bg-beige min-h-screen">
      <div className="container-custom section-padding">
        <div className="mb-8">
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">Shopping Bag</p>
          <h1 className="font-heading text-3xl md:text-4xl text-charcoal">Your Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-soft max-w-xl mx-auto">
            <ShoppingBag size={48} className="text-primary-200 mx-auto mb-4" />
            <h2 className="font-heading text-2xl text-charcoal mb-2">Your shopping bag is empty</h2>
            <p className="text-sm text-primary-500 mb-6">
              Discover ethnic wear, western wear, party wear, and seasonal collections crafted for you.
            </p>
            <Link href="/shop/all" className="btn-primary gap-2">
              Continue Shopping <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const effectivePrice = item.product.discounted_price ?? item.product.price;
                return (
                  <div
                    key={item.id}
                    className="bg-white p-4 sm:p-6 rounded-xl shadow-soft flex gap-4 sm:gap-6"
                  >
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="relative w-24 sm:w-28 aspect-[3/4] rounded-lg overflow-hidden bg-beige-100 flex-shrink-0"
                    >
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="font-heading text-lg text-charcoal hover:text-rose transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-primary-400 hover:text-red-600 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-2 text-xs">
                          <label className="flex items-center gap-1.5 text-primary-500">
                            Size:
                            <select
                              value={item.size}
                              onChange={(e) => updateVariant(item.id, e.target.value, item.color)}
                              className="border border-beige-300 rounded px-2 py-1 text-charcoal bg-white"
                            >
                              {item.product.sizes.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </label>
                          <label className="flex items-center gap-1.5 text-primary-500">
                            Color:
                            <select
                              value={item.color.name}
                              onChange={(e) => {
                                const nextColor =
                                  item.product.colors.find((c) => c.name === e.target.value) ||
                                  item.color;
                                updateVariant(item.id, item.size, nextColor);
                              }}
                              className="border border-beige-300 rounded px-2 py-1 text-charcoal bg-white"
                            >
                              {item.product.colors.map((c) => (
                                <option key={c.name} value={c.name}>{c.name}</option>
                              ))}
                            </select>
                          </label>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-beige-100">
                        <div className="flex items-center border border-beige-300 rounded">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-2 hover:bg-beige-50 disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3.5 text-sm font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-beige-50"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold text-base text-charcoal">
                            {formatPrice(effectivePrice * item.quantity)}
                          </p>
                          {item.product.discounted_price && (
                            <p className="text-xs text-primary-400 line-through">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2">
                <Link href="/shop/all" className="btn-ghost text-xs">
                  &larr; Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-soft space-y-5 sticky top-28">
              <h2 className="font-heading text-xl text-charcoal border-b border-beige-200 pb-3">
                Order Summary
              </h2>

              {/* Coupon */}
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-500 mb-2 font-medium flex items-center gap-1.5">
                  <Tag size={13} className="text-rose" /> Promo / Coupon Code
                </p>
                {couponCode ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded text-xs text-emerald-800">
                    <span>Applied: <strong>{couponCode}</strong> (-{formatPrice(couponDiscount)})</span>
                    <button type="button" onClick={removeCoupon} aria-label="Remove coupon">
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try POWER10"
                      className="flex-1 px-3 py-2 text-sm border border-beige-300 rounded focus:outline-none focus:border-primary"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary text-white text-xs font-medium uppercase tracking-wider rounded hover:bg-primary-800"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-2.5 text-sm border-t border-beige-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-primary-500">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                {productSavings > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Catalog Savings</span>
                    <span>-{formatPrice(productSavings)}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon ({couponCode})</span>
                    <span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-primary-500">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-primary-400">
                    Free shipping on orders ₹{siteConfig.freeShippingThreshold}+
                  </p>
                )}
              </div>

              <div className="flex justify-between text-lg font-semibold border-t border-beige-200 pt-4">
                <span>Order Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <Link href="/checkout" className="btn-primary w-full justify-center gap-2">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
