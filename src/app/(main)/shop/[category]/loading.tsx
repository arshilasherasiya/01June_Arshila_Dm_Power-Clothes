import { ProductGridSkeleton } from '@/components/ui/SkeletonCard';

export default function ShopCategoryLoading() {
  return (
    <div className="pt-28 md:pt-32 pb-20 bg-beige min-h-screen">
      <div className="h-48 skeleton mb-8" />
      <div className="container-custom section-padding">
        <ProductGridSkeleton count={8} />
      </div>
    </div>
  );
}
