'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User as UserIcon, Package, LogOut, Shield, Heart, ShoppingBag } from 'lucide-react';
import { createBrowserSupabaseClient, isSupabaseBrowserConfigured } from '@/lib/supabase/client';
import { formatPrice } from '@/data';
import toast from 'react-hot-toast';

interface AccountOrder {
  id: string;
  order_number: string;
  total: number;
  status: string;
  payment_method: string;
  created_at: string;
}

export default function AccountPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string>('');
  const [role, setRole] = useState<'customer' | 'admin'>('customer');
  const [orders, setOrders] = useState<AccountOrder[]>([]);
  const configured = isSupabaseBrowserConfigured();

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      setUserEmail(user.email || '');
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', user.id)
        .single();

      setFullName(profile?.full_name || user.user_metadata?.full_name || 'POWER Member');
      setRole(profile?.role === 'admin' ? 'admin' : 'customer');

      const res = await fetch('/api/orders');
      if (res.ok) {
        const d = await res.json();
        setOrders(d.orders || []);
      }
      setLoading(false);
    })();
  }, [configured]);

  const handleSignOut = async () => {
    const supabase = createBrowserSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
      toast.success('Signed out');
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className="pt-28 md:pt-36 pb-20 bg-beige min-h-screen">
      <div className="container-custom section-padding">
        <div className="mb-8">
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">Customer Portal</p>
          <h1 className="font-heading text-3xl md:text-4xl text-charcoal">My Account</h1>
        </div>

        {loading ? (
          <div className="h-64 skeleton rounded-xl" />
        ) : !userEmail ? (
          <div className="bg-white rounded-xl p-10 max-w-xl mx-auto text-center shadow-soft space-y-5">
            <UserIcon size={44} className="text-rose mx-auto" />
            <h2 className="font-heading text-2xl text-charcoal">Sign in to Your Account</h2>
            <p className="text-sm text-primary-500">
              {configured
                ? 'Sign in to view your order history, manage saved styles, and leave verified reviews.'
                : 'Supabase Authentication is not yet configured in .env.local. You can still browse, add to wishlist, and place Cash on Delivery orders as a guest.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/login" className="btn-primary">Sign In</Link>
              <Link href="/register" className="btn-secondary">Create Account</Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-soft space-y-5 h-fit">
              <div className="flex items-center gap-4 pb-4 border-b border-beige-200">
                <div className="w-12 h-12 rounded-full bg-rose/10 text-rose flex items-center justify-center font-heading text-xl font-bold">
                  {fullName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="font-heading text-lg text-charcoal">{fullName}</h2>
                  <p className="text-xs text-primary-400">{userEmail}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <Link href="/wishlist" className="flex items-center gap-2.5 p-2.5 rounded hover:bg-beige-50">
                  <Heart size={16} className="text-rose" /> Saved Wishlist
                </Link>
                <Link href="/cart" className="flex items-center gap-2.5 p-2.5 rounded hover:bg-beige-50">
                  <ShoppingBag size={16} className="text-rose" /> Shopping Bag
                </Link>
                {role === 'admin' && (
                  <Link href="/admin" className="flex items-center gap-2.5 p-2.5 rounded bg-primary text-white">
                    <Shield size={16} /> Open Admin Dashboard
                  </Link>
                )}
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="btn-secondary w-full justify-center gap-2 py-2.5 text-xs"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>

            <div className="lg:col-span-8 bg-white p-6 rounded-xl shadow-soft">
              <h2 className="font-heading text-xl text-charcoal mb-4 flex items-center gap-2">
                <Package size={18} className="text-rose" /> Order History
              </h2>

              {orders.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-primary-500 text-sm mb-4">You haven&apos;t placed any orders yet.</p>
                  <Link href="/shop/all" className="btn-primary text-xs">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-beige-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-semibold text-sm text-charcoal">
                          {order.order_number || order.id}
                        </p>
                        <p className="text-xs text-primary-400">
                          {new Date(order.created_at).toLocaleDateString('en-IN')} &middot;{' '}
                          <span className="uppercase">{order.payment_method}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="px-2.5 py-1 text-xs rounded-full bg-beige-100 text-charcoal capitalize">
                          {order.status}
                        </span>
                        <span className="font-semibold text-sm">{formatPrice(order.total)}</span>
                        <Link
                          href={`/order-confirmation?orderId=${encodeURIComponent(order.order_number || order.id)}`}
                          className="text-xs text-rose hover:underline"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
