import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Heart, ShieldCheck, Compass, ArrowRight } from 'lucide-react';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'About POWER CLOTHES — Indian Women’s Fashion Brand',
  description:
    'Discover the story of POWER CLOTHES — an Indian women’s fashion brand celebrating confidence, individuality, comfort, and personal style.',
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'website',
    url: '/about',
    title: 'About POWER CLOTHES — Indian Women’s Fashion Brand | POWER CLOTHES',
    description:
      'Discover the story of POWER CLOTHES — an Indian women’s fashion brand celebrating confidence, individuality, comfort, and personal style.',
  },
};

export default function AboutPage() {
  return (
    <div className="pt-28 md:pt-32 pb-20 bg-white min-h-screen">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about' },
        ]}
      />

      {/* Editorial Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="container-custom section-padding text-center max-w-3xl mx-auto">
          <p className="text-rose-200 text-xs tracking-[0.35em] uppercase mb-3">Our Identity</p>
          <h1 className="font-heading text-3xl md:text-5xl mb-5">
            Style Your Power. Define Your Style.
          </h1>
          <p className="text-white/75 text-base md:text-lg leading-relaxed">
            POWER is a women&apos;s fashion brand created to celebrate confidence, individuality, comfort, and personal style.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="container-custom section-padding py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <p className="text-rose text-xs tracking-[0.3em] uppercase font-medium">Our Story</p>
            <h2 className="font-heading text-3xl md:text-4xl text-charcoal">
              Designed for Women Who Own Every Room
            </h2>
            <p className="text-primary-600 leading-relaxed">
              Every garment at POWER CLOTHES begins with a simple belief: clothing should empower the woman wearing it — never restrict her. From boardrooms to festive celebrations and quiet weekend mornings, your wardrobe should adapt effortlessly to your life.
            </p>
            <p className="text-primary-600 leading-relaxed">
              Blending rich Indian textile sensibilities with crisp modern silhouettes, POWER curates ethnic wear, western wear, casual essentials, evening party wear, traditional festive ensembles, and seasonal edits tailored for women aged 18–40 across India.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-beige-100">
              <Image
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=80"
                alt="POWER CLOTHES Indian ethnic wear collection"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-beige-100 mt-8">
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80"
                alt="POWER CLOTHES modern western wear collection"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="bg-beige py-16 md:py-20">
        <div className="container-custom section-padding grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-soft space-y-3">
            <Compass size={28} className="text-rose" />
            <h2 className="font-heading text-2xl text-charcoal">Our Mission</h2>
            <p className="text-sm text-primary-600 leading-relaxed">
              Our mission is to make women feel confident and stylish through fashionable, comfortable, and accessible clothing thoughtfully designed for everyday and celebratory moments.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-soft space-y-3">
            <Sparkles size={28} className="text-rose" />
            <h2 className="font-heading text-2xl text-charcoal">Our Vision</h2>
            <p className="text-sm text-primary-600 leading-relaxed">
              To build a trusted women&apos;s fashion destination across India where modern craftsmanship, inclusive sizing, and timeless elegance inspire personal self-expression.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-soft space-y-3">
            <Heart size={28} className="text-rose" />
            <h2 className="font-heading text-2xl text-charcoal">Fashion Philosophy</h2>
            <p className="text-sm text-primary-600 leading-relaxed">
              True style balances comfort with poise. We prioritize breathable natural weaves, refined color palettes, and clean tailoring that elevates your wardrobe season after season.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose POWER & Brand Identity */}
      <section className="container-custom section-padding py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">The POWER Standard</p>
          <h2 className="font-heading text-3xl md:text-4xl text-charcoal">Why Choose POWER</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { title: 'Breathable Fabrics', text: 'Carefully chosen cottons, linens, silks, and soft crepes suited for Indian climates.' },
            { title: 'Inclusive Sizing', text: 'Thoughtful fits across XS to XXL and Free Size drapes designed for real proportions.' },
            { title: 'Versatile Aesthetics', text: 'Seamless transition between traditional Indian craftsmanship and modern western chic.' },
            { title: 'Dedicated Care', text: 'Transparent sizing guides, responsive support, and hassle-free 7-day returns.' },
          ].map((item) => (
            <div key={item.title} className="p-6 bg-beige-50 rounded-xl border border-beige-200">
              <ShieldCheck size={22} className="text-rose mb-3" />
              <h3 className="font-heading text-lg text-charcoal mb-2">{item.title}</h3>
              <p className="text-sm text-primary-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Brand Identity Palette Display */}
        <div className="bg-beige-50 p-8 md:p-10 rounded-xl border border-beige-200 text-center">
          <h3 className="font-heading text-2xl text-charcoal mb-2">Brand Color Identity</h3>
          <p className="text-sm text-primary-500 mb-6">
            POWER&apos;s visual language pairs sculpted espresso black and warm champagne blush with metallic rose copper.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { name: 'Espresso Black', hex: '#17100E' },
              { name: 'Silk Ivory', hex: '#FFF9F4' },
              { name: 'Champagne Blush', hex: '#F8EDE4' },
              { name: 'Rose Copper', hex: '#B87871' },
              { name: 'Pure White', hex: '#FFFFFF' },
              { name: 'Warm Charcoal', hex: '#261C1A' },
            ].map((swatch) => (
              <div key={swatch.hex} className="bg-white p-3 rounded-lg shadow-soft">
                <div
                  className="h-12 rounded border border-black/10 mb-2"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="text-xs font-medium text-charcoal">{swatch.name}</p>
                <p className="text-[10px] text-primary-400 font-mono">{swatch.hex}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/shop/all" className="btn-primary gap-2">
              Explore Our Collections <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
