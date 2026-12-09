import { createNoIndexMetadata } from '@/lib/seo';

export const metadata = createNoIndexMetadata(
  'My Account',
  'Manage your POWER CLOTHES profile, saved styles, and order history.'
);

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
