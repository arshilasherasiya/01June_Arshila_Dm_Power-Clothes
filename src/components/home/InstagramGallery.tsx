import Image from 'next/image';
import { Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function InstagramGallery() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80', alt: 'POWER CLOTHES Western Editorial Look' },
    { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80', alt: 'POWER CLOTHES Street Chic Look' },
    { src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80', alt: 'POWER CLOTHES Ethnic Kurti Style' },
    { src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80', alt: 'POWER CLOTHES Wrap Dress Inspiration' },
    { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80', alt: 'POWER CLOTHES Seasonal Collection' },
    { src: 'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?w=400&q=80', alt: 'POWER CLOTHES Evening Party Glamour' },
  ];

  return (
    <section className="py-14 bg-beige">
      <div className="text-center mb-8 px-4">
        <p className="text-rose text-xs tracking-[0.3em] uppercase mb-2 font-body">Follow Us</p>
        <h2 className="font-heading text-2xl md:text-3xl text-charcoal">
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose transition-colors"
          >
            @power_.clothes
          </a>
        </h2>
        <p className="text-primary-500 text-sm mt-2">
          Tag us in your POWER outfits — Style Your Power. Define Your Style.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white hover:bg-rose text-xs font-medium tracking-wide transition-colors shadow-soft"
            aria-label="Visit POWER CLOTHES Instagram"
          >
            <Instagram size={15} /> Follow on Instagram
          </a>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/25 bg-white text-charcoal hover:bg-primary hover:text-white text-xs font-medium tracking-wide transition-colors shadow-soft"
            aria-label="Visit POWER CLOTHES Facebook Page"
          >
            <Facebook size={15} /> Like us on Facebook
          </a>
        </div>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
        {images.map((img, i) => (
          <a
            key={i}
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="relative aspect-square overflow-hidden group"
            aria-label={img.alt}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 33vw, 17vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/35 transition-colors flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
