'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { products, formatPrice } from '@/data';
import { trackSearch } from '@/lib/analytics';

export function SearchOverlay() {
  const [query, setQuery] = useState('');
  const { closeSearch } = useUIStore();
  const router = useRouter();

  const results = query.trim().length >= 2
    ? products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.status === 'active' &&
          (p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q))
        );
      }).slice(0, 6)
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      trackSearch(query.trim());
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      closeSearch();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm animate-fade-in px-4"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
      aria-label="Search Products"
    >
      <div
        className="bg-white w-full max-w-3xl mx-auto mt-20 rounded-xl shadow-elevated overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSearch} className="flex items-center border-b border-beige-200">
          <Search size={20} className="ml-6 text-primary-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kurtis, sarees, dresses, co-ord sets..."
            className="flex-1 px-4 py-5 text-base md:text-lg bg-transparent focus:outline-none font-body text-charcoal"
            autoFocus
          />
          {query && (
            <button
              type="submit"
              className="px-4 py-2 mr-2 text-xs font-medium tracking-wider uppercase bg-primary text-white rounded hover:bg-primary-800 transition-colors"
            >
              Search
            </button>
          )}
          <button type="button" onClick={closeSearch} className="p-4 hover:text-rose transition-colors" aria-label="Close search">
            <X size={20} />
          </button>
        </form>

        {/* Popular quick searches */}
        {query.trim().length < 2 && (
          <div className="p-5">
            <p className="text-xs text-primary-400 uppercase tracking-wider mb-3">Popular Searches</p>
            <div className="flex flex-wrap gap-2">
              {['Kurti', 'Anarkali', 'Midi Dress', 'Co-ord Set', 'Gown', 'Saree', 'Jeans', 'Trench Coat'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    trackSearch(term);
                    router.push(`/search?q=${encodeURIComponent(term)}`);
                    closeSearch();
                  }}
                  className="px-3 py-1.5 text-xs bg-beige-100 hover:bg-rose hover:text-white text-charcoal rounded-full transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="max-h-80 overflow-y-auto p-4">
            <p className="text-xs text-primary-400 uppercase tracking-wider mb-3 px-2">
              Matching Products ({results.length})
            </p>
            {results.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  router.push(`/product/${product.slug}`);
                  closeSearch();
                }}
                className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-beige-50 transition-colors text-left"
              >
                <div className="relative w-14 h-16 bg-beige-200 rounded-md overflow-hidden flex-shrink-0">
                  <Image src={product.images[0]} alt={product.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-charcoal truncate">{product.name}</p>
                  <p className="text-xs text-primary-400 capitalize">{product.category.replace(/-/g, ' ')}</p>
                </div>
                <div className="ml-auto text-right">
                  {product.discounted_price ? (
                    <>
                      <p className="text-sm font-semibold text-charcoal">{formatPrice(product.discounted_price)}</p>
                      <p className="text-xs text-primary-400 line-through">{formatPrice(product.price)}</p>
                    </>
                  ) : (
                    <p className="text-sm font-semibold text-charcoal">{formatPrice(product.price)}</p>
                  )}
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={handleSearch}
              className="w-full mt-2 py-2.5 text-xs font-medium uppercase tracking-wider text-rose hover:bg-beige-50 rounded flex items-center justify-center gap-1"
            >
              View all search results <ArrowRight size={14} />
            </button>
          </div>
        )}

        {query.trim().length >= 2 && results.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-primary-500 text-sm">No products found for &ldquo;{query}&rdquo;</p>
          </div>
        )}
      </div>
    </div>
  );
}
