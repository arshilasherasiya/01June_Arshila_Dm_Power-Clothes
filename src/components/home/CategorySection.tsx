'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data';
import { motion } from 'framer-motion';

export function CategorySection() {
  return (
    <section className="section-spacing bg-white">
      <div className="container-custom section-padding">
        <div className="text-center mb-12">
          <p className="text-rose text-xs tracking-[0.3em] uppercase mb-3 font-body">Explore</p>
          <h2 className="font-heading text-3xl md:text-4xl text-charcoal mb-4">Shop by Category</h2>
          <p className="text-primary-500 text-sm max-w-xl mx-auto">
            From elegant ethnic wear to contemporary western fashion, find the perfect style for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/shop/${category.slug}`}
                className="group relative block aspect-[3/4] lg:aspect-[4/5] rounded-xl overflow-hidden"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="overlay-dark" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7">
                  <h3 className="font-heading text-lg md:text-xl text-white mb-1">{category.name}</h3>
                  <p className="text-white/60 text-xs mb-3 line-clamp-2 hidden sm:block">
                    {category.description.slice(0, 80)}...
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-white text-xs font-medium tracking-wider uppercase group-hover:text-rose-200 transition-colors">
                    Explore <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
