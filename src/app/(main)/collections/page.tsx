import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { listCategories, listProducts } from '@/lib/store-data';
import { ProductCard } from '@/components/product/ProductCard';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Curated Collections',
  description:
    'Explore POWER CLOTHES curated collections — from handcrafted ethnic silhouettes and festive wedding ensembles to effortless western and seasonal wear.',
  alternates: { canonical: '/collections' },
  openGraph: {
    type: 'website',
    url: '/collections',
    title: 'Curated Collections | POWER CLOTHES',
    description:
      'Explore POWER CLOTHES curated collections — from handcrafted ethnic silhouettes and festive wedding ensembles to effortless western and seasonal wear.',
  },
};

export default async function CollectionsPage() {
  const [categories, allProducts] = await Promise.all([listCategories(), listProducts()]);
  const featured = allProducts.filter((p) => p.is_featured).slice(0, 8);

  return (
    <div className="pt-28 md:pt-32 pb-20 bg-beige min-h-screen">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Collections', url: '/collections' },
        ]}
      />

      {/* Header Banner */}
      <section className="bg-primary text-white py-14 md:py-20">
        <div className="container-custom section-padding text-center">
          <p className="text-rose-200 text-xs tracking-[0.35em] uppercase mb-3">POWER Edit</p>
          <h1 className="font-heading text-3xl md:text-5xl mb-4">Curated Fashion Collections</h1>
          <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto">
            Thoughtfully styled edits celebrating every side of your personal style — heritage craft, tailored power dressing, and effortless everyday ease.
          </p>
        </div>
      </section>

      {/* Editorial Category Showcase */}
      <section className="container-custom section-padding py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-xl overflow-hidden shadow-soft grid grid-cols-1 sm:grid-cols-2 group"
            >
              <div className="relative aspect-[4/5] sm:aspect-auto overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-rose text-xs tracking-[0.25em] uppercase mb-2">Collection</p>
                  <h2 className="font-heading text-2xl text-charcoal mb-3">{cat.name}</h2>
                  <p className="text-sm text-primary-500 leading-relaxed mb-4">{cat.description}</p>
                  {cat.subcategories && (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {cat.subcategories.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/shop/${cat.slug}?sub=${sub.slug}`}
                          className="text-xs px-2.5 py-1 bg-beige-100 hover:bg-rose hover:text-white rounded text-charcoal transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link
                  href={`/shop/${cat.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary hover:text-rose transition-colors"
                >
                  Explore {cat.name} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Featured Pieces */}
      <section className="container-custom section-padding pt-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">Studio Picks</p>
            <h2 className="font-heading text-2xl md:text-3xl text-charcoal">Featured Pieces</h2>
          </div>
          <Link href="/shop/all" className="text-sm font-medium text-charcoal hover:text-rose flex items-center gap-1">
            Shop All <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
