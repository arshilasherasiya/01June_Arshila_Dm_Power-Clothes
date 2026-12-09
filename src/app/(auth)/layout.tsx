import { createNoIndexMetadata } from '@/lib/seo';

export const metadata = createNoIndexMetadata(
  'Customer Sign In & Registration',
  'Sign in or create a POWER CLOTHES account to manage orders, reviews, and wishlist items.'
);

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
