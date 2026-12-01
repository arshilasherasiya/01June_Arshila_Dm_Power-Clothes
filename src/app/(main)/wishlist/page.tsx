'use client';

import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { ProductCard } from '@/components/product/ProductCard';

export default function WishlistPage() {
  const mounted = useHasMounted();
  const { items } = useWishlistStore();

  const wishlistItems = mounted ? items : [];

  return (
    <div className="pt-28 md:pt-36 pb-20 bg-beige min-h-screen">
      <div className="container-custom section-padding">
        <div className="mb-10">
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2">Saved Styles</p>
          <h1 className="font-heading text-3xl md:text-4xl text-charcoal">
            My Wishlist ({wishlistItems.length})
          </h1>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-soft max-w-xl mx-auto">
            <Heart size={44} className="text-rose/40 mx-auto mb-4" />
            <h2 className="font-heading text-2xl text-charcoal mb-2">Your wishlist is empty</h2>
            <p className="text-sm text-primary-500 mb-6">
              Tap the heart icon on any POWER style to save your favourites here.
            </p>
            <Link href="/shop/all" className="btn-primary gap-2">
              Explore Collections <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
