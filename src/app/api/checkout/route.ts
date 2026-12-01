import { NextRequest, NextResponse } from 'next/server';
import { calculateServerOrderTotals, validateShippingAddress } from '@/lib/order-calc';

export async function POST(request: NextRequest) {
  try {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (
      !keyId ||
      !keySecret ||
      keyId === 'your_razorpay_key_id' ||
      keySecret === 'your_razorpay_key_secret'
    ) {
      return NextResponse.json(
        {
          error:
            'Razorpay payment gateway is not configured. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your environment variables, or choose Cash on Delivery.',
          code: 'RAZORPAY_NOT_CONFIGURED',
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const addressError = validateShippingAddress(body.shippingAddress || {});
    if (addressError) {
      return NextResponse.json({ error: addressError }, { status: 400 });
    }

    const totals = await calculateServerOrderTotals(body.items || [], body.couponCode);
    if (totals.error) {
      return NextResponse.json({ error: totals.error }, { status: 400 });
    }

    const amountPaise = Math.round(totals.total * 100);
    const receipt = `pwr_rcpt_${Date.now()}`;
    const authToken = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const rzpResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt,
        notes: {
          brand: 'POWER CLOTHES',
          customer_email: body.shippingAddress.email,
        },
      }),
    });

    const rzpData = await rzpResponse.json();
    if (!rzpResponse.ok || !rzpData.id) {
      return NextResponse.json(
        { error: rzpData?.error?.description || 'Failed to initiate Razorpay order.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      razorpayOrderId: rzpData.id,
      amount: rzpData.amount,
      currency: rzpData.currency,
      keyId,
      totals,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Checkout initialization failed' },
      { status: 500 }
    );
  }
}
