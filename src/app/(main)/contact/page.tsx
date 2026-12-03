import type { Metadata } from 'next';
import { ContactFormClient } from '@/components/contact/ContactFormClient';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact POWER CLOTHES in Rajkot or online for order support, sizing advice, styling inquiries, custom requests, and boutique directions.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-32 pb-20 bg-beige min-h-screen">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Contact Us', url: '/contact' },
        ]}
      />

      <section className="bg-primary text-white py-14 md:py-20 mb-12">
        <div className="container-custom section-padding text-center">
          <p className="text-rose-200 text-xs tracking-[0.35em] uppercase mb-3">Customer Care</p>
          <h1 className="font-heading text-3xl md:text-5xl mb-3">Contact Us</h1>
          <p className="text-white/70 text-sm md:text-base max-w-xl mx-auto">
            We&apos;d love to hear from you. Reach out anytime for order assistance, styling advice, or inquiries.
          </p>
        </div>
      </section>

      <div className="container-custom section-padding">
        <ContactFormClient />
      </div>
    </div>
  );
}
