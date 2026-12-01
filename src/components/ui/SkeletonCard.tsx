export function SkeletonCard() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="aspect-[3/4] rounded-lg skeleton" />
      <div className="h-3 w-1/3 rounded skeleton" />
      <div className="h-4 w-3/4 rounded skeleton" />
      <div className="h-4 w-1/2 rounded skeleton" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
