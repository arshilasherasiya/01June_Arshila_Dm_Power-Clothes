import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-beige flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full bg-white rounded-xl p-10 text-center shadow-soft space-y-5">
        <p className="text-rose text-xs tracking-[0.3em] uppercase font-medium">404 — Page Not Found</p>
        <h1 className="font-heading text-3xl md:text-4xl text-charcoal">
          Style Not Found
        </h1>
        <p className="text-sm text-primary-500 leading-relaxed">
          The page you are looking for may have moved or is no longer available. Explore our women&apos;s ethnic, western, and festive collections below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/" className="btn-primary gap-2 text-xs">
            Return Home <ArrowRight size={14} />
          </Link>
          <Link href="/shop/all" className="btn-secondary text-xs">
            Shop All Collections
          </Link>
        </div>
      </div>
    </div>
  );
}
