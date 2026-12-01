import { CheckCircle2, XCircle } from 'lucide-react';
import { isSupabaseServerConfigured } from '@/lib/supabase/server';
import { SeedDatabaseButton } from '@/components/admin/SeedDatabaseButton';

export const dynamic = 'force-dynamic';

export default function AdminSettingsPage() {
  const supabaseOk = isSupabaseServerConfigured();
  const integrations = [
    {
      name: 'Supabase PostgreSQL & Auth',
      configured: supabaseOk,
      envVars: 'NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY',
    },
    {
      name: 'Razorpay Payment Gateway (UPI & Online)',
      configured:
        !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID &&
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID !== 'your_razorpay_key_id' &&
        !!process.env.RAZORPAY_KEY_SECRET &&
        process.env.RAZORPAY_KEY_SECRET !== 'your_razorpay_key_secret',
      envVars: 'NEXT_PUBLIC_RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET',
    },
    {
      name: 'Google Analytics 4 (GA4)',
      configured: !!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
      envVars: 'NEXT_PUBLIC_GA_MEASUREMENT_ID',
    },
    {
      name: 'Google Tag Manager (GTM)',
      configured: !!process.env.NEXT_PUBLIC_GTM_CONTAINER_ID,
      envVars: 'NEXT_PUBLIC_GTM_CONTAINER_ID',
    },
    {
      name: 'Google Ads Conversion Tracking',
      configured: !!process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID,
      envVars: 'NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID, NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL',
    },
    {
      name: 'Google Search Console Meta Verification',
      configured: !!process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      envVars: 'NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION',
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Settings &amp; Integrations Status</h1>
        <p className="text-sm text-primary-500 mt-1">
          Live configuration audit for database, payment, analytics, and verification integrations.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-soft divide-y divide-beige-100">
        {integrations.map((item) => (
          <div key={item.name} className="p-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-medium text-charcoal">{item.name}</h2>
              <p className="text-xs text-primary-400 mt-1 font-mono">{item.envVars}</p>
            </div>
            {item.configured ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full">
                <CheckCircle2 size={14} /> Configured
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 text-xs font-medium rounded-full">
                <XCircle size={14} /> Not Configured
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-soft flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl text-charcoal">Database Catalog Seeding</h2>
          <p className="text-xs text-primary-500 mt-1">
            Populate your Supabase PostgreSQL tables with the 6 categories, 25 subcategories, 28 sample products, and 6 blog articles.
          </p>
        </div>
        <SeedDatabaseButton enabled={supabaseOk} />
      </div>
    </div>
  );
}
