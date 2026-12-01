'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllLink?: string;
  viewAllText?: string;
  bgColor?: string;
}

export function ProductSection({
  title,
  subtitle,
  products,
  viewAllLink,
  viewAllText = 'View All',
  bgColor = 'bg-beige',
}: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className={`section-spacing ${bgColor}`}>
      <div className="container-custom section-padding">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2 font-body">Collection</p>
            <h2 className="font-heading text-2xl md:text-3xl text-charcoal">{title}</h2>
            {subtitle && (
              <p className="text-primary-500 text-sm mt-2 max-w-md">{subtitle}</p>
            )}
          </div>
          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-charcoal hover:text-rose transition-colors group"
            >
              {viewAllText}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>

        {/* Mobile view all */}
        {viewAllLink && (
          <div className="mt-8 text-center sm:hidden">
            <Link href={viewAllLink} className="btn-secondary">
              {viewAllText}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
