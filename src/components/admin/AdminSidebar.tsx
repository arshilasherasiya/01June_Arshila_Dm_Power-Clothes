'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Package, Tags, ShoppingCart, Users,
  FileText, MessageSquare, Settings, ArrowLeft, LogOut
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

const adminNav = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Products & Inventory', href: '/admin/products', icon: Package },
  { name: 'Categories', href: '/admin/categories', icon: Tags },
  { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { name: 'Customers', href: '/admin/customers', icon: Users },
  { name: 'Blog Posts', href: '/admin/blog', icon: FileText },
  { name: 'Contact Inquiries', href: '/admin/contacts', icon: MessageSquare },
  { name: 'Settings & Integrations', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar({ adminEmail }: { adminEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createBrowserSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    toast.success('Signed out of admin portal');
    router.push('/login');
  };

  return (
    <aside className="w-full lg:w-64 bg-primary text-white flex-shrink-0 flex flex-col justify-between min-h-fit lg:min-h-screen">
      <div>
        <div className="p-6 border-b border-white/10">
          <BrandLogo variant="light" size="sm" asLink={false} />
          <p className="text-[10px] uppercase tracking-[0.25em] text-rose-200 mt-3">
            Admin Console
          </p>
          <p className="text-xs text-white/50 truncate mt-0.5">{adminEmail}</p>
        </div>

        <nav className="p-4 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
          {adminNav.map((item) => {
            const active =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-rose text-white font-medium'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <item.icon size={16} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="hidden lg:block p-4 border-t border-white/10 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-white/70 hover:text-white rounded hover:bg-white/10"
        >
          <ArrowLeft size={14} /> View Storefront
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white/70 hover:text-rose-200 rounded hover:bg-white/10"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
