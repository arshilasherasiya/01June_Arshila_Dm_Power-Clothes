'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice } from '@/data';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showSizePicker, setShowSizePicker] = useState(false);
  const mounted = useHasMounted();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const wishlisted = mounted ? isInWishlist(product.id) : false;

  const currentImage =
    isHovered && product.images.length > 1 ? product.images[1] : product.images[0];

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock <= 0) return;

    if (product.sizes.length === 1) {
      addItem(product, product.sizes[0], product.colors[0]);
    } else {
      setShowSizePicker((prev) => !prev);
    }
  };

  const handleSelectSizeAndAdd = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, size, product.colors[0]);
    setShowSizePicker(false);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizePicker(false);
      }}
    >
      <Link href={`/product/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-beige-100 rounded-lg overflow-hidden mb-3">
          <Image
            src={currentImage}
            alt={`${product.name} — ${product.category.replace(/-/g, ' ')}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={priority}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.is_new_arrival && (
              <span className="px-2.5 py-1 bg-primary text-white text-[10px] font-medium tracking-wider uppercase rounded-sm">
                New Arrival
              </span>
            )}
            {product.is_bestseller && (
              <span className="px-2.5 py-1 bg-rose text-white text-[10px] font-medium tracking-wider uppercase rounded-sm">
                Bestseller
              </span>
            )}
            {product.discount_percentage && (
              <span className="px-2.5 py-1 bg-emerald-700 text-white text-[10px] font-medium tracking-wider uppercase rounded-sm">
                {product.discount_percentage}% Off
              </span>
            )}
            {product.stock <= 0 && (
              <span className="px-2.5 py-1 bg-charcoal/90 text-white text-[10px] font-medium tracking-wider uppercase rounded-sm">
                Out of Stock
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft transition-transform hover:scale-110 active:scale-95"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={16}
              className={`transition-colors ${wishlisted ? 'fill-rose text-rose' : 'text-charcoal'}`}
            />
          </button>

          {/* Inline Size Picker + Quick Add (Desktop hover or tapped) */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-10 p-3 transition-all duration-300 ${
              isHovered || showSizePicker ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
            }`}
          >
            {showSizePicker && (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="mb-2 bg-white/95 backdrop-blur-md p-2.5 rounded shadow-card"
              >
                <p className="text-[10px] uppercase tracking-wider text-primary-500 mb-1.5 font-medium">
                  Select Size to Add
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={(e) => handleSelectSizeAndAdd(e, size)}
                      className="px-2.5 py-1 text-xs font-medium border border-primary-200 rounded hover:border-primary hover:bg-primary hover:text-white transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleQuickAddClick}
                disabled={product.stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary text-white text-xs font-medium tracking-wider uppercase rounded hover:bg-primary-800 disabled:opacity-50 transition-colors"
              >
                <ShoppingBag size={14} />
                {product.stock <= 0 ? 'Sold Out' : showSizePicker ? 'Choose Size' : 'Quick Add'}
              </button>
              <span
                className="w-10 flex items-center justify-center bg-white text-charcoal rounded hover:bg-beige-50 transition-colors"
                aria-hidden="true"
              >
                <Eye size={14} />
              </span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-1.5">
          <p className="text-[11px] text-primary-400 uppercase tracking-wider">
            {product.category.replace(/-/g, ' ')}
          </p>
          <h3 className="font-medium text-sm text-charcoal group-hover:text-rose transition-colors line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            {product.discounted_price ? (
              <>
                <span className="font-semibold text-sm text-charcoal">
                  {formatPrice(product.discounted_price)}
                </span>
                <span className="text-xs text-primary-400 line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs text-emerald-700 font-medium">
                  ({product.discount_percentage}% off)
                </span>
              </>
            ) : (
              <span className="font-semibold text-sm text-charcoal">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Colors */}
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={`${color.name}-${color.hex}`}
                className="w-3.5 h-3.5 rounded-full border border-primary-200"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-primary-400">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
