'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  SlidersHorizontal, X, ChevronDown, ArrowUpDown, RotateCcw, ChevronRight, Search
} from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';
import { viewItemList } from '@/lib/analytics';

interface ShopListingClientProps {
  initialProducts: Product[];
  categories: Category[];
  currentCategory?: Category | null;
  pageTitle: string;
  pageDescription: string;
  bannerImage?: string;
  initialSubcategory?: string;
  initialSort?: string;
  initialDiscount?: number;
  initialSearch?: string;
  breadcrumbLabel?: string;
}

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const PRICE_RANGES = [
  { label: 'Under ₹1,000', min: 0, max: 999 },
  { label: '₹1,000 – ₹2,499', min: 1000, max: 2499 },
  { label: '₹2,500 – ₹4,999', min: 2500, max: 4999 },
  { label: '₹5,000 & Above', min: 5000, max: 999999 },
];

export function ShopListingClient({
  initialProducts,
  categories,
  currentCategory,
  pageTitle,
  pageDescription,
  bannerImage,
  initialSubcategory = '',
  initialSort = 'recommended',
  initialDiscount = 0,
  initialSearch = '',
  breadcrumbLabel,
}: ShopListingClientProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    currentCategory ? [currentCategory.slug] : []
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(initialSubcategory);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [minDiscount, setMinDiscount] = useState<number>(initialDiscount);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Keep query-driven filters synced when navigating via Header links without remount
  useEffect(() => {
    setSelectedSubcategory(initialSubcategory);
  }, [initialSubcategory]);

  useEffect(() => {
    setSortBy(initialSort);
  }, [initialSort]);

  useEffect(() => {
    setMinDiscount(initialDiscount);
  }, [initialDiscount]);

  useEffect(() => {
    setSearchTerm(initialSearch);
  }, [initialSearch]);

  // Extract unique colors from available products
  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    initialProducts.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [initialProducts]);

  // Subcategories based on current category or selected category
  const availableSubcategories = useMemo(() => {
    if (currentCategory?.subcategories) return currentCategory.subcategories;
    if (selectedCategories.length === 1) {
      return categories.find((c) => c.slug === selectedCategories[0])?.subcategories || [];
    }
    return categories.flatMap((c) => c.subcategories || []);
  }, [currentCategory, selectedCategories, categories]);

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (!currentCategory && selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedSubcategory) {
      list = list.filter((p) => p.subcategory === selectedSubcategory);
    }
    if (selectedSizes.length > 0) {
      list = list.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }
    if (selectedColors.length > 0) {
      list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c.name)));
    }
    if (priceRange) {
      list = list.filter((p) => {
        const eff = p.discounted_price ?? p.price;
        return eff >= priceRange.min && eff <= priceRange.max;
      });
    }
    if (minDiscount > 0) {
      list = list.filter((p) => (p.discount_percentage ?? 0) >= minDiscount);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'newest':
        list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'popularity':
        list.sort((a, b) => b.review_count - a.review_count || b.rating - a.rating);
        break;
      case 'price_asc':
        list.sort((a, b) => (a.discounted_price ?? a.price) - (b.discounted_price ?? b.price));
        break;
      case 'price_desc':
        list.sort((a, b) => (b.discounted_price ?? b.price) - (a.discounted_price ?? a.price));
        break;
      default:
        list.sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
    }

    return list;
  }, [
    initialProducts,
    currentCategory,
    selectedCategories,
    selectedSubcategory,
    selectedSizes,
    selectedColors,
    priceRange,
    minDiscount,
    inStockOnly,
    searchTerm,
    sortBy,
  ]);

  useEffect(() => {
    if (filteredProducts.length > 0) {
      viewItemList(
        pageTitle,
        filteredProducts.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.discounted_price ?? p.price,
          category: p.category,
        }))
      );
    }
  }, [pageTitle, filteredProducts]);

  const toggleItem = (list: string[], setter: (v: string[]) => void, value: string) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const resetFilters = () => {
    if (!currentCategory) setSelectedCategories([]);
    setSelectedSubcategory('');
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange(null);
    setMinDiscount(0);
    setInStockOnly(false);
    setSearchTerm('');
    setSortBy('recommended');
  };

  const activeFilterCount =
    (!currentCategory ? selectedCategories.length : 0) +
    (selectedSubcategory ? 1 : 0) +
    selectedSizes.length +
    selectedColors.length +
    (priceRange ? 1 : 0) +
    (minDiscount > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-beige-200 pb-3">
        <span className="font-heading text-lg text-charcoal">Filters</span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs text-rose hover:underline"
          >
            <RotateCcw size={12} /> Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Category (shown on /shop/all) */}
      {!currentCategory && (
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
            Category
          </h2>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat.slug)}
                  className="rounded border-primary-300 text-primary focus:ring-rose"
                />
                <span className="text-charcoal">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Subcategory / Product Type */}
      {availableSubcategories.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
            Product Type
          </h2>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSubcategory('')}
              className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                !selectedSubcategory
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-charcoal border-beige-300 hover:border-primary'
              }`}
            >
              All
            </button>
            {availableSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() =>
                  setSelectedSubcategory(selectedSubcategory === sub.slug ? '' : sub.slug)
                }
                className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                  selectedSubcategory === sub.slug
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-charcoal border-beige-300 hover:border-primary'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
          Size
        </h2>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleItem(selectedSizes, setSelectedSizes, size)}
              className={`min-w-[2.5rem] px-2.5 py-1.5 text-xs font-medium rounded border transition-colors ${
                selectedSizes.includes(size)
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-charcoal border-beige-300 hover:border-primary'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
          Color
        </h2>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((c) => {
            const active = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleItem(selectedColors, setSelectedColors, c.name)}
                title={c.name}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-colors ${
                  active
                    ? 'border-primary bg-primary text-white'
                    : 'border-beige-300 bg-white text-charcoal hover:border-primary'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
          Price Range
        </h2>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => {
            const active = priceRange?.min === range.min && priceRange?.max === range.max;
            return (
              <label key={range.label} className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="price-range"
                  checked={active}
                  onChange={() => setPriceRange(active ? null : { min: range.min, max: range.max })}
                  className="border-primary-300 text-primary focus:ring-rose"
                />
                <span>{range.label}</span>
              </label>
            );
          })}
          {priceRange && (
            <button
              type="button"
              onClick={() => setPriceRange(null)}
              className="text-xs text-rose hover:underline"
            >
              Reset price filter
            </button>
          )}
        </div>
      </div>

      {/* Discount */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
          Discount
        </h2>
        <div className="space-y-2">
          {[10, 20, 25].map((pct) => (
            <label key={pct} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="radio"
                name="discount-filter"
                checked={minDiscount === pct}
                onChange={() => setMinDiscount(minDiscount === pct ? 0 : pct)}
                className="border-primary-300 text-primary focus:ring-rose"
              />
              <span>{pct}% &amp; Above</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
          Availability
        </h2>
        <label className="flex items-center gap-2.5 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded border-primary-300 text-primary focus:ring-rose"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pt-28 md:pt-32 pb-20 bg-beige min-h-screen">
      {/* Category / Collection Banner */}
      <div className="relative bg-primary text-white overflow-hidden">
        {bannerImage && (
          <Image
            src={bannerImage}
            alt={`${pageTitle} — POWER CLOTHES women’s fashion`}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
        )}
        <div className="relative container-custom section-padding py-12 md:py-16">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/shop/all" className="hover:text-white transition-colors">Shop</Link>
            {(breadcrumbLabel || pageTitle) && (
              <>
                <ChevronRight size={12} />
                <span className="text-rose-200">{breadcrumbLabel || pageTitle}</span>
              </>
            )}
          </nav>

          <h1 className="font-heading text-3xl md:text-5xl mb-3">{pageTitle}</h1>
          <p className="text-white/75 text-sm md:text-base max-w-2xl leading-relaxed">
            {pageDescription}
          </p>
        </div>
      </div>

      {/* Subcategory Quick Chips */}
      {availableSubcategories.length > 0 && (
        <div className="bg-white border-b border-beige-200">
          <div className="container-custom section-padding py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedSubcategory('')}
              className={`px-4 py-1.5 text-xs uppercase tracking-wider rounded-full whitespace-nowrap transition-colors ${
                !selectedSubcategory
                  ? 'bg-primary text-white'
                  : 'bg-beige-100 text-charcoal hover:bg-beige-200'
              }`}
            >
              All Styles
            </button>
            {availableSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() =>
                  setSelectedSubcategory(selectedSubcategory === sub.slug ? '' : sub.slug)
                }
                className={`px-4 py-1.5 text-xs uppercase tracking-wider rounded-full whitespace-nowrap transition-colors ${
                  selectedSubcategory === sub.slug
                    ? 'bg-primary text-white'
                    : 'bg-beige-100 text-charcoal hover:bg-beige-200'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="container-custom section-padding pt-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-beige-300">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white border border-beige-300 rounded text-sm font-medium text-charcoal"
            >
              <SlidersHorizontal size={16} />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
            <p className="text-sm text-primary-600">
              Showing <span className="font-semibold text-charcoal">{visibleProducts.length}</span> of{' '}
              <span className="font-semibold text-charcoal">{filteredProducts.length}</span> products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by keyword..."
                aria-label="Filter products by keyword"
                className="bg-white border border-beige-300 rounded pl-8 pr-3 py-1.5 text-sm text-charcoal placeholder:text-primary-400 focus:outline-none focus:border-primary w-44 sm:w-56"
              />
            </div>
            <ArrowUpDown size={15} className="text-primary-500" />
            <label htmlFor="sort-select" className="text-xs uppercase tracking-wider text-primary-500 hidden sm:inline">
              Sort by:
            </label>
            <div className="relative">
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-beige-300 rounded px-3.5 py-2 pr-8 text-sm text-charcoal focus:outline-none focus:border-primary"
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest Arrivals</option>
                <option value="popularity">Popularity</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-primary-400" />
            </div>
          </div>
        </div>

        {/* Sidebar + Product Grid */}
        <div className="flex gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0 bg-white p-6 rounded-xl shadow-soft sticky top-28">
            <FilterContent />
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            <h2 className="sr-only">{pageTitle} Catalog</h2>
            {visibleProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center shadow-soft">
                <h2 className="font-heading text-2xl text-charcoal mb-2">No matching styles found</h2>
                <p className="text-sm text-primary-500 mb-6">
                  Try clearing some filters or exploring another category.
                </p>
                <button type="button" onClick={resetFilters} className="btn-primary">
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {visibleProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} priority={i < 6} />
                  ))}
                </div>

                {/* Pagination / Load More */}
                {visibleCount < filteredProducts.length && (
                  <div className="mt-12 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 12)}
                      className="btn-secondary"
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Product Filters">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-full max-w-xs bg-white shadow-elevated flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-beige-200">
              <span className="font-heading text-lg">Filter Products</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 hover:text-rose"
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterContent />
            </div>
            <div className="p-4 border-t border-beige-200 flex gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-primary w-full justify-center py-3"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
