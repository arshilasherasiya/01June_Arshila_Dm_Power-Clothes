import { createNoIndexMetadata } from '@/lib/seo';

export const metadata = createNoIndexMetadata(
  'Order Confirmation',
  'View your POWER CLOTHES order confirmation details and tracking reference.'
);

export default function OrderConfirmationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
