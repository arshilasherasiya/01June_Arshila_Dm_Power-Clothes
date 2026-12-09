import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Store Policies — Shipping, Returns, Privacy & Terms',
  description:
    'Read POWER CLOTHES India shipping policy (free above ₹999), 7-day returns and size exchange policy, privacy practices, and terms of service.',
  alternates: { canonical: '/policies' },
  openGraph: {
    type: 'website',
    url: '/policies',
    title: 'Store Policies — Shipping, Returns, Privacy & Terms | POWER CLOTHES',
    description:
      'Read POWER CLOTHES India shipping policy (free above ₹999), 7-day returns and size exchange policy, privacy practices, and terms of service.',
  },
};

export default function PoliciesPage() {
  return (
    <div className="pt-28 md:pt-36 pb-20 bg-beige min-h-screen">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Store Policies', url: '/policies' },
        ]}
      />
      <div className="container-custom section-padding max-w-4xl space-y-8">
        <div>
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">Customer Information</p>
          <h1 className="font-heading text-3xl md:text-4xl text-charcoal">Store Policies</h1>
        </div>

        <section id="shipping" className="bg-white p-8 rounded-xl shadow-soft space-y-3">
          <h2 className="font-heading text-2xl text-charcoal">Shipping Policy</h2>
          <p className="text-sm text-primary-600 leading-relaxed">
            Orders across India receive complimentary shipping on totals of ₹{siteConfig.freeShippingThreshold} or above. A flat shipping charge of ₹{siteConfig.standardShippingFee} applies to orders under ₹{siteConfig.freeShippingThreshold}. Orders are typically dispatched within 24–48 business hours.
          </p>
        </section>

        <section id="returns" className="bg-white p-8 rounded-xl shadow-soft space-y-3">
          <h2 className="font-heading text-2xl text-charcoal">Returns &amp; Exchanges</h2>
          <p className="text-sm text-primary-600 leading-relaxed">
            Eligible unworn, unwashed items with original tags intact may be requested for return or size exchange within 7 days of delivery. Please reach out via our Contact Us page with your order number to initiate a return.
          </p>
        </section>

        <section id="privacy" className="bg-white p-8 rounded-xl shadow-soft space-y-3">
          <h2 className="font-heading text-2xl text-charcoal">Privacy Policy</h2>
          <p className="text-sm text-primary-600 leading-relaxed">
            POWER CLOTHES collects only the information needed to fulfill your orders, support your account, and send updates you subscribe to. Optional analytics and advertising cookies are controlled via your Cookie Preferences banner.
          </p>
        </section>

        <section id="terms" className="bg-white p-8 rounded-xl shadow-soft space-y-3">
          <h2 className="font-heading text-2xl text-charcoal">Terms of Service</h2>
          <p className="text-sm text-primary-600 leading-relaxed">
            All prices are listed in Indian Rupees (INR ₹) inclusive of applicable taxes. Product availability, promotional discounts, and coupon codes are subject to catalog verification at checkout.
          </p>
        </section>
      </div>
    </div>
  );
}
