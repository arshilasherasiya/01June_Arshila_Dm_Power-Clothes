import { COUPON_CODES, siteConfig } from '@/config/site';
import { getProductById } from '@/lib/store-data';
import { OrderItem, ShippingAddress } from '@/types';

export interface IncomingCartLine {
  productId: string;
  quantity: number;
  size: string;
  colorName: string;
}

export function validateShippingAddress(addr: Partial<ShippingAddress>): string | null {
  if (!addr.full_name || addr.full_name.trim().length < 2) return 'Please enter your full name.';
  if (!addr.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr.email.trim())) {
    return 'Please enter a valid email address.';
  }
  const digits = (addr.phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!addr.address || addr.address.trim().length < 6) {
    return 'Please enter your complete street address.';
  }
  if (!addr.city || addr.city.trim().length < 2) return 'Please enter your city.';
  if (!addr.state || addr.state.trim().length < 2) return 'Please select your state.';
  if (!addr.pin_code || !/^\d{6}$/.test(addr.pin_code.trim())) {
    return 'Please enter a valid 6-digit PIN code.';
  }
  return null;
}

export async function calculateServerOrderTotals(
  lines: IncomingCartLine[],
  couponCode?: string | null
): Promise<{
  error?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  appliedCoupon: string | null;
}> {
  if (!Array.isArray(lines) || lines.length === 0) {
    return { error: 'Your shopping bag is empty.', items: [], subtotal: 0, discount: 0, shipping: 0, total: 0, appliedCoupon: null };
  }

  const orderItems: OrderItem[] = [];
  let subtotal = 0;

  for (const line of lines) {
    const product = await getProductById(line.productId);
    if (!product || product.status !== 'active') {
      return {
        error: `One or more items in your bag are no longer available.`,
        items: [],
        subtotal: 0,
        discount: 0,
        shipping: 0,
        total: 0,
        appliedCoupon: null,
      };
    }
    if (!line.size) {
      return {
        error: `Please select a size for ${product.name}.`,
        items: [],
        subtotal: 0,
        discount: 0,
        shipping: 0,
        total: 0,
        appliedCoupon: null,
      };
    }

    const qty = Math.max(1, Math.min(20, Math.floor(Number(line.quantity) || 1)));
    if (product.stock < qty) {
      return {
        error: `Insufficient stock for ${product.name}. Available: ${product.stock}.`,
        items: [],
        subtotal: 0,
        discount: 0,
        shipping: 0,
        total: 0,
        appliedCoupon: null,
      };
    }

    const unitEffectivePrice = product.discounted_price ?? product.price;
    subtotal += unitEffectivePrice * qty;

    orderItems.push({
      id: `${product.id}-${line.size}-${line.colorName}`,
      product_id: product.id,
      product_name: product.name,
      product_image: product.images[0] || '',
      quantity: qty,
      size: line.size,
      color: line.colorName || product.colors[0]?.name || 'Default',
      price: product.price,
      discounted_price: product.discounted_price,
    });
  }

  let couponDiscount = 0;
  let appliedCoupon: string | null = null;
  if (couponCode) {
    const normalized = couponCode.trim().toUpperCase();
    const coupon = COUPON_CODES[normalized];
    if (coupon && subtotal >= coupon.minOrder) {
      appliedCoupon = normalized;
      couponDiscount =
        coupon.type === 'percent'
          ? Math.round((subtotal * coupon.value) / 100)
          : Math.min(coupon.value, subtotal);
    }
  }

  const afterCoupon = Math.max(0, subtotal - couponDiscount);
  const shipping =
    afterCoupon >= siteConfig.freeShippingThreshold ? 0 : siteConfig.standardShippingFee;
  const total = afterCoupon + shipping;

  return {
    items: orderItems,
    subtotal,
    discount: couponDiscount,
    shipping,
    total,
    appliedCoupon,
  };
}
