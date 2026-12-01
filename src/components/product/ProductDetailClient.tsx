'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Heart, ShoppingBag, Ruler, Truck, RotateCcw, ShieldCheck,
  Minus, Plus, ZoomIn, X, ChevronRight, ChevronLeft, Star, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Product, ProductColor, ProductReview } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useRecentlyViewedStore } from '@/store/useRecentlyViewedStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice } from '@/data';
import { ProductCard } from '@/components/product/ProductCard';
import { viewItem } from '@/lib/analytics';
import toast from 'react-hot-toast';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  initialReviews: ProductReview[];
}

const SIZE_CHART = [
  { size: 'XS', uk: '6', bust: '32" / 81 cm', waist: '26" / 66 cm', hip: '35" / 89 cm' },
  { size: 'S', uk: '8', bust: '34" / 86 cm', waist: '28" / 71 cm', hip: '37" / 94 cm' },
  { size: 'M', uk: '10', bust: '36" / 91 cm', waist: '30" / 76 cm', hip: '39" / 99 cm' },
  { size: 'L', uk: '12', bust: '38" / 97 cm', waist: '32" / 81 cm', hip: '41" / 104 cm' },
  { size: 'XL', uk: '14', bust: '40" / 102 cm', waist: '34" / 86 cm', hip: '43" / 109 cm' },
  { size: 'XXL', uk: '16', bust: '42" / 107 cm', waist: '36" / 91 cm', hip: '45" / 114 cm' },
];

export function ProductDetailClient({
  product,
  relatedProducts,
  initialReviews,
}: ProductDetailClientProps) {
  const router = useRouter();
  const mounted = useHasMounted();
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { items: recentlyViewed, addViewed } = useRecentlyViewedStore();

  const [activeImage, setActiveImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Enforce explicit size selection unless product only has 1 size (e.g. 'Free Size')
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : ''
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0] || { name: 'Default', hex: '#171717' }
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [pinCode, setPinCode] = useState('');
  const [pinStatus, setPinStatus] = useState<string | null>(null);

  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const wishlisted = mounted ? isInWishlist(product.id) : false;

  useEffect(() => {
    addViewed(product);
    viewItem({
      id: product.id,
      name: product.name,
      price: product.discounted_price ?? product.price,
      category: product.category,
    });
  }, [product, addViewed]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const validateAndAdd = (): boolean => {
    if (!selectedSize) {
      setSizeError(true);
      toast.error('Please select a size before adding to bag.');
      return false;
    }
    if (product.stock <= 0) {
      toast.error('This item is currently out of stock.');
      return false;
    }
    setSizeError(false);
    addItem(product, selectedSize, selectedColor, quantity);
    return true;
  };

  const handleBuyNow = () => {
    if (validateAndAdd()) {
      router.push('/checkout');
    }
  };

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pinCode.trim())) {
      setPinStatus('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setPinStatus(`Delivery available to ${pinCode}. Estimated dispatch within 24–48 hours (3–6 business days across India).`);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      toast.error('Please enter both a title and review comment.');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          rating: reviewRating,
          title: reviewTitle.trim(),
          comment: reviewComment.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Please sign in to submit a review.');
        return;
      }
      if (data.review) {
        setReviews([data.review, ...reviews]);
        setReviewTitle('');
        setReviewComment('');
        toast.success('Thank you! Your review has been published.');
      }
    } catch {
      toast.error('Could not submit review right now.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const otherRecentlyViewed = mounted
    ? recentlyViewed.filter((p) => p.id !== product.id).slice(0, 4)
    : [];

  return (
    <div className="pt-28 md:pt-32 pb-24 bg-white">
      <div className="container-custom section-padding">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-primary-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-rose">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop/all" className="hover:text-rose">Shop</Link>
          <ChevronRight size={12} />
          <Link href={`/shop/${product.category}`} className="hover:text-rose capitalize">
            {product.category.replace(/-/g, ' ')}
          </Link>
          <ChevronRight size={12} />
          <span className="text-charcoal font-medium">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:w-20 flex-shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[3/4] w-16 md:w-20 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImage === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main Image with Zoom */}
            <div className="flex-1 relative">
              <div
                className="relative aspect-[3/4] bg-beige-100 rounded-xl overflow-hidden cursor-zoom-in"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
                onClick={() => setIsLightboxOpen(true)}
              >
                <Image
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-200"
                  style={
                    isZoomed
                      ? {
                          transform: 'scale(1.8)',
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : undefined
                  }
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLightboxOpen(true);
                  }}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-soft hover:bg-white transition-colors"
                  aria-label="Zoom image"
                >
                  <ZoomIn size={18} />
                </button>
                {product.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-soft hover:bg-white transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImage((prev) => (prev + 1) % product.images.length);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-soft hover:bg-white transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right: Info & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs uppercase tracking-[0.25em] text-rose font-medium">
                  {product.category.replace(/-/g, ' ')}
                </span>
                <span className="text-xs text-primary-400">SKU: {product.sku}</span>
              </div>
              <h1 className="font-heading text-2xl md:text-4xl text-charcoal mb-3">{product.name}</h1>
              <p className="text-sm text-primary-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-beige-200">
              {product.discounted_price ? (
                <>
                  <span className="font-heading text-2xl md:text-3xl font-semibold text-charcoal">
                    {formatPrice(product.discounted_price)}
                  </span>
                  <span className="text-base text-primary-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded">
                    Save {product.discount_percentage}%
                  </span>
                </>
              ) : (
                <span className="font-heading text-2xl md:text-3xl font-semibold text-charcoal">
                  {formatPrice(product.price)}
                </span>
              )}
              <span className="text-xs text-primary-400 ml-auto">Inclusive of all taxes</span>
            </div>

            {/* Stock availability */}
            <div className="flex items-center gap-2 text-sm">
              {product.stock > 5 ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 size={16} /> In Stock &amp; Ready to Ship
                </span>
              ) : product.stock > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-amber-700 font-medium">
                  <AlertCircle size={16} /> Only {product.stock} left in stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-red-600 font-medium">
                  <AlertCircle size={16} /> Currently Out of Stock
                </span>
              )}
            </div>

            {/* Color Selector */}
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-charcoal mb-2.5">
                Color: <span className="font-normal text-primary-500">{selectedColor.name}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor.hex === color.hex && selectedColor.name === color.name;
                  return (
                    <button
                      key={`${color.name}-${color.hex}`}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-all ${
                        active
                          ? 'border-primary ring-1 ring-primary bg-beige-50 font-medium'
                          : 'border-beige-300 hover:border-primary-400'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-charcoal">
                  Select Size {selectedSize ? `: ${selectedSize}` : '(Required)'}
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-xs text-rose hover:underline font-medium"
                >
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`min-w-[3rem] px-3.5 py-2.5 text-sm font-medium rounded border transition-all ${
                      selectedSize === size
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white text-charcoal border-beige-300 hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
                  <AlertCircle size={13} /> Please select a size before adding this item to your bag.
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-wider font-semibold text-charcoal">Quantity</span>
              <div className="inline-flex items-center border border-beige-300 rounded">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 hover:bg-beige-50 disabled:opacity-40"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                  className="p-2.5 hover:bg-beige-50 disabled:opacity-40"
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={validateAndAdd}
                disabled={product.stock <= 0}
                className="btn-primary flex-1 gap-2 disabled:opacity-50"
              >
                <ShoppingBag size={16} />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="btn-rose flex-1 disabled:opacity-50"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={() => toggleItem(product)}
                className="px-4 py-3.5 border border-beige-300 rounded-sm hover:border-rose flex items-center justify-center transition-colors"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart size={18} className={wishlisted ? 'fill-rose text-rose' : 'text-charcoal'} />
              </button>
            </div>

            {/* Delivery Check */}
            <div className="bg-beige-50 p-4 rounded-xl border border-beige-200 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal flex items-center gap-2">
                <Truck size={15} className="text-rose" /> Check Delivery Availability
              </p>
              <form onSubmit={handlePinCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit PIN code"
                  className="flex-1 px-3 py-2 text-sm bg-white border border-beige-300 rounded focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white text-xs font-medium uppercase tracking-wider rounded hover:bg-primary-800"
                >
                  Check
                </button>
              </form>
              {pinStatus && <p className="text-xs text-primary-600">{pinStatus}</p>}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-beige-200 text-xs text-primary-500">
                <span className="flex items-center gap-1.5"><Truck size={13} className="text-rose" /> Free shipping ₹999+</span>
                <span className="flex items-center gap-1.5"><RotateCcw size={13} className="text-rose" /> 7-day easy returns</span>
                <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-rose" /> Verified quality</span>
              </div>
            </div>

            {/* Product Details Accordions */}
            <div className="divide-y divide-beige-200 border-t border-b border-beige-200">
              <details open className="py-4">
                <summary className="font-medium text-sm text-charcoal cursor-pointer">
                  Description &amp; Craftsmanship
                </summary>
                <p className="text-sm text-primary-600 leading-relaxed mt-3">
                  {product.detailed_description}
                </p>
              </details>
              <details className="py-4">
                <summary className="font-medium text-sm text-charcoal cursor-pointer">
                  Fabric, Size &amp; Fit
                </summary>
                <ul className="text-sm text-primary-600 space-y-1.5 mt-3">
                  <li><strong>Fabric:</strong> {product.fabric || 'Premium blended weave'}</li>
                  <li><strong>Fit:</strong> {product.fit || 'True to size'}</li>
                  <li><strong>Care:</strong> {product.care_instructions || 'Follow garment care label'}</li>
                </ul>
              </details>
              <details className="py-4">
                <summary className="font-medium text-sm text-charcoal cursor-pointer">
                  Shipping &amp; Returns
                </summary>
                <p className="text-sm text-primary-600 leading-relaxed mt-3">
                  Complimentary shipping on all orders above ₹999 across India (₹99 standard shipping below ₹999). Cash on Delivery, UPI, and online card payments supported. Easy 7-day return &amp; size exchange on unworn items with original tags.
                </p>
              </details>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-20 pt-12 border-t border-beige-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl md:text-3xl text-charcoal mb-3">Customer Reviews</h2>
              <p className="text-sm text-primary-500 mb-6">
                Verified feedback from customers who purchased this style. Share your experience below.
              </p>

              <form onSubmit={handleReviewSubmit} className="bg-beige-50 p-6 rounded-xl space-y-4">
                <h3 className="font-heading text-lg">Write a Review</h3>
                <div>
                  <label className="text-xs uppercase tracking-wider font-medium block mb-1.5">Rating</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          size={20}
                          className={star <= reviewRating ? 'fill-rose text-rose' : 'text-primary-300'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Review headline"
                  className="input-field"
                  required
                />
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="How did it fit and feel?"
                  className="input-field"
                  required
                />
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="btn-primary w-full justify-center py-3"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {reviews.length === 0 ? (
                <div className="bg-beige-50 p-8 rounded-xl text-center">
                  <p className="font-heading text-lg text-charcoal mb-1">No customer reviews yet</p>
                  <p className="text-sm text-primary-500">
                    Be the first to share how you styled {product.name}.
                  </p>
                </div>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="border border-beige-200 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < rev.rating ? 'fill-rose text-rose' : 'text-primary-200'}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-primary-400">
                        {new Date(rev.created_at).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <h4 className="font-medium text-charcoal mb-1">{rev.title}</h4>
                    <p className="text-sm text-primary-600 mb-2">{rev.comment}</p>
                    <p className="text-xs text-primary-400">— {rev.user_name}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="font-heading text-2xl md:text-3xl text-charcoal mb-8">You May Also Love</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {otherRecentlyViewed.length > 0 && (
          <section className="mt-20">
            <h2 className="font-heading text-2xl md:text-3xl text-charcoal mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {otherRecentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Add to Cart Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-beige-200 px-4 py-3 flex items-center gap-3 md:hidden shadow-elevated">
        <div>
          <p className="text-xs text-primary-400 line-clamp-1">{product.name}</p>
          <p className="font-semibold text-sm text-charcoal">
            {formatPrice(product.discounted_price ?? product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={validateAndAdd}
          disabled={product.stock <= 0}
          className="btn-primary ml-auto py-2.5 px-5 text-xs"
        >
          {selectedSize ? `Add (${selectedSize})` : 'Select Size & Add'}
        </button>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Women's Size Guide"
        >
          <div
            className="bg-white rounded-xl max-w-xl w-full p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-beige-200">
              <h3 className="font-heading text-xl text-charcoal">POWER Women&apos;s Size Guide</h3>
              <button type="button" onClick={() => setSizeGuideOpen(false)} aria-label="Close size guide">
                <X size={20} />
              </button>
            </div>
            <p className="text-xs text-primary-500 mb-4">
              Body measurements below help you pick your ideal POWER fit. If you are between sizes, choose the larger size for a relaxed drape.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="bg-beige-100 text-charcoal">
                    <th className="p-2.5 font-semibold">Size</th>
                    <th className="p-2.5 font-semibold">UK</th>
                    <th className="p-2.5 font-semibold">Bust</th>
                    <th className="p-2.5 font-semibold">Waist</th>
                    <th className="p-2.5 font-semibold">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-200">
                  {SIZE_CHART.map((row) => (
                    <tr key={row.size}>
                      <td className="p-2.5 font-semibold">{row.size}</td>
                      <td className="p-2.5">{row.uk}</td>
                      <td className="p-2.5">{row.bust}</td>
                      <td className="p-2.5">{row.waist}</td>
                      <td className="p-2.5">{row.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Product Image Lightbox"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-rose-200"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <div
            className="relative w-[90vw] h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={product.images[activeImage] || product.images[0]}
              alt={product.name}
              fill
              sizes="90vw"
              className="object-contain rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
}
