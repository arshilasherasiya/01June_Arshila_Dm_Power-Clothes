import { StoreMapCard } from '@/components/contact/StoreMapCard';

export function StoreLocationSection() {
  return (
    <section className="section-spacing bg-white" aria-label="Store Location">
      <div className="container-custom section-padding">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2 font-body">
            Find Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-charcoal mb-3">
            Visit Our Rajkot Store
          </h2>
          <p className="text-primary-500 text-sm">
            Experience our latest ethnic, western, casual, and festive collections in person on 150 Feet Ring Road, Rajkot.
          </p>
        </div>

        <StoreMapCard />
      </div>
    </section>
  );
}
