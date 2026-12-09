import { createNoIndexMetadata } from '@/lib/seo';

export const metadata = createNoIndexMetadata(
  'Shopping Bag',
  'Review your selected women’s clothing items and apply promo codes in your POWER CLOTHES shopping bag.'
);

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
