import { createNoIndexMetadata } from '@/lib/seo';

export const metadata = createNoIndexMetadata(
  'My Wishlist',
  'View and manage your saved women’s fashion favourites at POWER CLOTHES.'
);

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
