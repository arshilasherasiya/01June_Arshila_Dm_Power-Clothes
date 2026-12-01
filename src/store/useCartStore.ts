import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, ProductColor } from '@/types';
import { COUPON_CODES, siteConfig } from '@/config/site';
import { addToCart as trackAddToCart, removeFromCart as trackRemoveFromCart } from '@/lib/analytics';
import toast from 'react-hot-toast';

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  addItem: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateVariant: (id: string, newSize: string, newColor: ProductColor) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  clearCart: () => void;
  getTotal: () => number;
  getSubtotal: () => number;
  getDiscount: () => number;
  getCouponDiscount: () => number;
  getShipping: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,

      addItem: (product, size, color, quantity = 1) => {
        if (!size) {
          toast.error('Please select a size');
          return;
        }
        const items = get().items;
        const existingIndex = items.findIndex(
          (item) => item.product.id === product.id && item.size === size && item.color.hex === color.hex
        );

        if (existingIndex > -1) {
          const updated = [...items];
          const maxStock = product.stock > 0 ? product.stock : 99;
          updated[existingIndex].quantity = Math.min(updated[existingIndex].quantity + quantity, maxStock);
          set({ items: updated });
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${size}-${color.hex}`,
            product,
            quantity,
            size,
            color,
          };
          set({ items: [...items, newItem] });
        }

        trackAddToCart({
          id: product.id,
          name: product.name,
          price: product.discounted_price || product.price,
          category: product.category,
          quantity,
          variant: `${size} / ${color.name}`,
        });
        toast.success(`${product.name} (${size}) added to bag`);
      },

      removeItem: (id) => {
        const target = get().items.find((i) => i.id === id);
        if (target) {
          trackRemoveFromCart({
            id: target.product.id,
            name: target.product.name,
            price: target.product.discounted_price || target.product.price,
            category: target.product.category,
            quantity: target.quantity,
          });
        }
        set({ items: get().items.filter((item) => item.id !== id) });
        toast.success('Item removed from bag');
      },

      updateQuantity: (id, quantity) => {
        if (quantity < 1) return;
        set({
          items: get().items.map((item) => {
            if (item.id !== id) return item;
            const maxStock = item.product.stock > 0 ? item.product.stock : 99;
            return { ...item, quantity: Math.min(quantity, maxStock) };
          }),
        });
      },

      updateVariant: (id, newSize, newColor) => {
        const items = get().items;
        const current = items.find((i) => i.id === id);
        if (!current) return;

        const nextId = `${current.product.id}-${newSize}-${newColor.hex}`;
        const duplicate = items.find((i) => i.id === nextId && i.id !== id);
        if (duplicate) {
          set({
            items: items
              .filter((i) => i.id !== id)
              .map((i) => (i.id === nextId ? { ...i, quantity: i.quantity + current.quantity } : i)),
          });
        } else {
          set({
            items: items.map((i) =>
              i.id === id ? { ...i, id: nextId, size: newSize, color: newColor } : i
            ),
          });
        }
      },

      applyCoupon: (rawCode) => {
        const code = rawCode.trim().toUpperCase();
        const coupon = COUPON_CODES[code];
        if (!coupon) {
          return { ok: false, message: 'Invalid coupon code. Try POWER10, FESTIVE15, or WELCOME200.' };
        }
        const subtotal = get().getSubtotal();
        if (subtotal < coupon.minOrder) {
          return {
            ok: false,
            message: `Minimum order of ₹${coupon.minOrder.toLocaleString('en-IN')} required for ${code}.`,
          };
        }
        set({ couponCode: code });
        return { ok: true, message: `Coupon ${code} applied (${coupon.label})` };
      },

      removeCoupon: () => set({ couponCode: null }),

      clearCart: () => set({ items: [], couponCode: null }),

      getSubtotal: () =>
        get().items.reduce(
          (total, item) => total + (item.product.discounted_price || item.product.price) * item.quantity,
          0
        ),

      getDiscount: () =>
        get().items.reduce((total, item) => {
          if (item.product.discounted_price) {
            return total + (item.product.price - item.product.discounted_price) * item.quantity;
          }
          return total;
        }, 0),

      getCouponDiscount: () => {
        const code = get().couponCode;
        if (!code) return 0;
        const coupon = COUPON_CODES[code];
        if (!coupon) return 0;
        const subtotal = get().getSubtotal();
        if (subtotal < coupon.minOrder) return 0;
        if (coupon.type === 'percent') {
          return Math.round((subtotal * coupon.value) / 100);
        }
        return Math.min(coupon.value, subtotal);
      },

      getShipping: () => {
        const afterCoupon = Math.max(0, get().getSubtotal() - get().getCouponDiscount());
        if (afterCoupon === 0) return 0;
        return afterCoupon >= siteConfig.freeShippingThreshold ? 0 : siteConfig.standardShippingFee;
      },

      getTotal: () => {
        const afterCoupon = Math.max(0, get().getSubtotal() - get().getCouponDiscount());
        return afterCoupon + get().getShipping();
      },

      getItemCount: () => get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    { name: 'power-cart' }
  )
);
