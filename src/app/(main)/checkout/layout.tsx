import { createNoIndexMetadata } from '@/lib/seo';

export const metadata = createNoIndexMetadata(
  'Checkout',
  'Complete your POWER CLOTHES order securely with Cash on Delivery, UPI, or online payment across India.'
);

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
