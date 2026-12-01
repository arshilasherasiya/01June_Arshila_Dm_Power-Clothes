export default function BlogLoading() {
  return (
    <div className="pt-28 md:pt-32 pb-20 bg-beige min-h-screen">
      <div className="h-48 skeleton mb-10" />
      <div className="container-custom section-padding grid grid-cols-1 md:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl overflow-hidden shadow-soft p-4 space-y-3">
            <div className="aspect-[16/10] rounded skeleton" />
            <div className="h-4 w-28 rounded skeleton" />
            <div className="h-6 w-full rounded skeleton" />
            <div className="h-14 w-full rounded skeleton" />
          </div>
        ))}
      </div>
    </div>
  );
}
