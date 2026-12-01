import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getCurrentUser } from '@/lib/auth';
import { createOrderRecord } from '@/lib/store-data';
import { calculateServerOrderTotals, validateShippingAddress } from '@/lib/order-calc';

export async function POST(request: NextRequest) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret || keySecret === 'your_razorpay_key_secret') {
      return NextResponse.json(
        { error: 'Razorpay verification secret is not configured.' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      shippingAddress,
      items,
      couponCode,
      paymentMethod,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing Razorpay payment verification parameters.' },
        { status: 400 }
      );
    }

    // Cryptographic HMAC-SHA256 verification
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const sigBuf = Buffer.from(String(razorpay_signature), 'utf8');
    const expectedBuf = Buffer.from(expectedSignature, 'utf8');
    const isValid =
      sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Payment signature verification failed.' },
        { status: 400 }
      );
    }

    const addressError = validateShippingAddress(shippingAddress || {});
    if (addressError) {
      return NextResponse.json({ error: addressError }, { status: 400 });
    }

    const totals = await calculateServerOrderTotals(items || [], couponCode);
    if (totals.error) {
      return NextResponse.json({ error: totals.error }, { status: 400 });
    }

    const user = await getCurrentUser();
    const orderNumber = `PWR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const result = await createOrderRecord({
      orderNumber,
      userId: user?.id || null,
      items: totals.items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      paymentMethod: paymentMethod === 'upi' ? 'upi' : 'online',
      paymentStatus: 'paid',
      paymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      shippingAddress,
      couponCode: totals.appliedCoupon,
    });

    if (!result.order || result.error) {
      return NextResponse.json(
        { error: result.error || 'Payment verified, but order persistence failed.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ verified: true, order: result.order });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Payment verification failed' },
      { status: 500 }
    );
  }
}
