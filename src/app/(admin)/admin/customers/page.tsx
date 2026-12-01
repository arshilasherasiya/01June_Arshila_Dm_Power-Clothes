import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function AdminCustomersPage() {
  const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());

  let customers: Array<{
    id: string;
    email: string;
    full_name: string;
    phone: string | null;
    role: string;
    created_at: string;
  }> = [];

  if (db) {
    const { data } = await db
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    customers = data || [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Customer Management</h1>
        <p className="text-sm text-primary-500 mt-1">View registered customer profiles and account roles.</p>
      </div>

      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        {customers.length === 0 ? (
          <div className="p-10 text-center text-sm text-primary-500">
            No registered customer accounts yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-beige-50 border-b border-beige-200 text-xs uppercase text-primary-500">
                  <th className="py-3.5 px-4">Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-100">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 px-4 font-medium">{c.full_name || '—'}</td>
                    <td className="py-3 px-4 text-primary-600">{c.email}</td>
                    <td className="py-3 px-4 text-primary-500">{c.phone || '—'}</td>
                    <td className="py-3 px-4 capitalize text-xs">{c.role}</td>
                    <td className="py-3 px-4 text-xs text-primary-500">
                      {new Date(c.created_at).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
