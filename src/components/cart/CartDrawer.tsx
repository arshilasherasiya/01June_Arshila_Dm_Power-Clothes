'use client';

import Link from 'next/link';
import Image from 'next/image';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { siteConfig } from '@/config/site';
import { formatPrice } from '@/data';

export function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    getSubtotal,
    getCouponDiscount,
    getShipping,
    getTotal,
    getItemCount,
  } = useCartStore();
  const { closeCartDrawer } = useUIStore();

  const subtotal = getSubtotal();
  const couponDiscount = getCouponDiscount();
  const afterCoupon = Math.max(0, subtotal - couponDiscount);
  const amountForFreeShipping = Math.max(0, siteConfig.freeShippingThreshold - afterCoupon);

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={closeCartDrawer} />

      {/* Drawer */}
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-elevated flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-beige-200">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} />
            <h2 className="font-heading text-lg">Shopping Bag ({getItemCount()})</h2>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            className="p-1.5 hover:text-rose transition-colors"
            aria-label="Close shopping bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free shipping progress */}
        {items.length > 0 && (
          <div className="bg-beige-50 px-6 py-2.5 border-b border-beige-200 flex items-center gap-2 text-xs text-charcoal">
            <Truck size={15} className="text-rose flex-shrink-0" />
            {amountForFreeShipping === 0 ? (
              <span>You&apos;ve unlocked <strong>Free Shipping</strong> on your order!</span>
            ) : (
              <span>
                Add <strong>{formatPrice(amountForFreeShipping)}</strong> more for Free Shipping
              </span>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-primary-200 mb-4" />
              <p className="text-lg font-heading mb-2">Your bag is empty</p>
              <p className="text-sm text-primary-400 mb-6">
                Explore our ethnic, western, casual, and party wear collections.
              </p>
              <Link href="/shop/all" onClick={closeCartDrawer} className="btn-primary">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-beige-100">
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={closeCartDrawer}
                    className="relative w-20 h-24 bg-beige-100 rounded-md overflow-hidden flex-shrink-0"
                  >
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={closeCartDrawer}
                      className="text-sm font-medium text-charcoal hover:text-rose truncate block"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-primary-400 mt-0.5">
                      Size: {item.size} &nbsp;|&nbsp; Color: {item.color.name}
                    </p>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center border border-beige-200 rounded">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-beige-50 transition-colors disabled:opacity-40"
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-beige-50 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="text-sm font-semibold">
                        {formatPrice((item.product.discounted_price || item.product.price) * item.quantity)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="p-1 h-fit text-primary-400 hover:text-rose transition-colors"
                    aria-label="Remove item"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-beige-200 px-6 py-4 space-y-2.5 bg-white">
            <div className="flex justify-between text-sm">
              <span className="text-primary-500">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-sm text-emerald-700">
                <span>Coupon Discount</span>
                <span>-{formatPrice(couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-primary-500">Shipping</span>
              <span className="font-medium">{getShipping() === 0 ? 'Free' : formatPrice(getShipping())}</span>
            </div>
            <div className="flex justify-between text-base font-semibold pt-2 border-t border-beige-100">
              <span>Total</span>
              <span>{formatPrice(getTotal())}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCartDrawer}
              className="btn-primary w-full justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <Link
              href="/cart"
              onClick={closeCartDrawer}
              className="btn-ghost w-full justify-center text-xs"
            >
              View Full Shopping Bag
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
