'use client';

import Link from 'next/link';
import Image from 'next/image';

export function PromoBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left Banner */}
        <div className="relative min-h-[400px] md:min-h-[500px]">
          <Image
            src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=80"
            alt="POWER CLOTHES festive ethnic wear collection — kurtis, sarees, and lehengas"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <p className="text-rose-200 text-xs tracking-[0.3em] uppercase mb-2">Festive Edit</p>
            <h3 className="font-heading text-2xl md:text-3xl text-white mb-3">
              Ethnic Elegance
            </h3>
            <p className="text-white/60 text-sm mb-5 max-w-sm">
              Celebrate tradition with our exquisite collection of kurtis, sarees, and lehengas.
            </p>
            <Link href="/shop/ethnic-wear" className="btn-rose text-xs">
              Shop Ethnic Wear
            </Link>
          </div>
        </div>

        {/* Right Banner */}
        <div className="relative min-h-[400px] md:min-h-[500px]">
          <Image
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80"
            alt="POWER CLOTHES modern western wear collection for women"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <p className="text-rose-200 text-xs tracking-[0.3em] uppercase mb-2">New Arrivals</p>
            <h3 className="font-heading text-2xl md:text-3xl text-white mb-3">
              Western Chic
            </h3>
            <p className="text-white/60 text-sm mb-5 max-w-sm">
              Modern silhouettes and trending styles for the contemporary woman.
            </p>
            <Link href="/shop/western-wear" className="btn-secondary border-white text-white hover:bg-white hover:text-primary text-xs">
              Shop Western Wear
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
