import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { createNoIndexMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = createNoIndexMetadata(
  'Admin Portal',
  'POWER CLOTHES store administration dashboard.'
);

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-beige flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full p-8 rounded-xl shadow-soft text-center space-y-4">
          <ShieldAlert size={44} className="text-rose mx-auto" />
          <h1 className="font-heading text-2xl text-charcoal">Admin Access Restricted</h1>
          <p className="text-sm text-primary-500">
            This dashboard is protected by role-based authorization. Please sign in with an authorized administrator account.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/login?redirect=/admin" className="btn-primary text-xs">
              Sign In as Admin
            </Link>
            <Link href="/" className="btn-secondary text-xs">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige flex flex-col lg:flex-row">
      <AdminSidebar adminEmail={user.email} />
      <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-x-hidden">{children}</main>
    </div>
  );
}
