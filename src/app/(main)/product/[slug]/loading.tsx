export default function ProductDetailLoading() {
  return (
    <div className="pt-28 md:pt-32 pb-20 bg-white min-h-screen container-custom section-padding">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 aspect-[3/4] rounded-xl skeleton" />
        <div className="lg:col-span-5 space-y-5">
          <div className="h-4 w-24 rounded skeleton" />
          <div className="h-10 w-3/4 rounded skeleton" />
          <div className="h-20 w-full rounded skeleton" />
          <div className="h-12 w-full rounded skeleton" />
          <div className="h-12 w-full rounded skeleton" />
        </div>
      </div>
    </div>
  );
}
